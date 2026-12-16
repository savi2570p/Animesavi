-- 1. Role / membership helpers only answer about the caller ---------------------------------
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
  AND (
    _user_id = auth.uid()
    OR COALESCE(auth.role(), '') = 'service_role'
    OR COALESCE(current_setting('role', true), '') = 'service_role'
    OR session_user <> 'authenticator'
  )
$function$;

CREATE OR REPLACE FUNCTION public.is_party_member(_party_id uuid, _user_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.watch_party_members m
    JOIN public.watch_parties p ON p.id = m.party_id
    WHERE m.party_id = _party_id AND m.user_id = _user_id AND p.is_active = true
  )
  AND (
    _user_id = auth.uid()
    OR COALESCE(auth.role(), '') = 'service_role'
    OR COALESCE(current_setting('role', true), '') = 'service_role'
    OR session_user <> 'authenticator'
  )
$function$;

-- 2. Former uploaders lose owner-based catalogue access --------------------------------------
DROP POLICY "Users can update anime they uploaded or admins" ON public.anime;
CREATE POLICY "Admins can update any anime" ON public.anime
  FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));

DROP POLICY "Users can delete anime they uploaded or admins" ON public.anime;
CREATE POLICY "Current uploaders delete own anime or admins" ON public.anime
  FOR DELETE TO authenticated
  USING (
    (uploader_id = (select auth.uid()) AND (select public.has_role((select auth.uid()), 'uploader')))
    OR (select public.has_role((select auth.uid()), 'admin'))
  );

DROP POLICY "Uploaders can manage seasons" ON public.seasons;
CREATE POLICY "Admins can manage seasons" ON public.seasons
  FOR ALL TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));

DROP POLICY "Uploaders can manage episodes" ON public.episodes;
CREATE POLICY "Admins can manage episodes" ON public.episodes
  FOR ALL TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));

-- 3. Popularity numbers on anime are admin-only ----------------------------------------------
CREATE OR REPLACE FUNCTION public.protect_anime_featured()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF auth.uid() IS NULL OR public.has_role(auth.uid(), 'admin') THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'INSERT' THEN
    NEW.is_featured := false;
    NEW.view_count := 0;
    NEW.like_count := 0;
  ELSE
    NEW.is_featured := OLD.is_featured;
    NEW.view_count := OLD.view_count;
    NEW.like_count := OLD.like_count;
  END IF;
  RETURN NEW;
END $function$;

-- 4. Featured flag on vault videos is admin-only ---------------------------------------------
CREATE OR REPLACE FUNCTION public.protect_shadow_flix_featured()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF auth.uid() IS NULL OR public.has_role(auth.uid(), 'admin') THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'INSERT' THEN
    NEW.is_featured := false;
  ELSE
    NEW.is_featured := OLD.is_featured;
  END IF;
  RETURN NEW;
END $function$;

CREATE TRIGGER protect_shadow_flix_featured
  BEFORE INSERT OR UPDATE ON public.shadow_flix_content
  FOR EACH ROW EXECUTE FUNCTION public.protect_shadow_flix_featured();

-- 5. Collection likes change only through real likes -----------------------------------------
CREATE OR REPLACE FUNCTION public.protect_collection_likes()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'INSERT' THEN
    NEW.likes := 0;
  ELSIF pg_trigger_depth() <= 1 THEN
    -- A direct edit; the like counter itself runs one trigger level deeper.
    NEW.likes := OLD.likes;
  END IF;
  RETURN NEW;
END $function$;

CREATE TRIGGER protect_collection_likes
  BEFORE INSERT OR UPDATE ON public.shared_collections
  FOR EACH ROW EXECUTE FUNCTION public.protect_collection_likes();

-- 6. Banned accounts cannot post ------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.reject_banned_author()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF EXISTS (
    SELECT 1 FROM public.user_bans b
    WHERE b.user_id = NEW.user_id AND b.expires_at > now()
  ) THEN
    RAISE EXCEPTION 'This account is temporarily banned from posting.' USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END $function$;

CREATE TRIGGER reject_banned_author BEFORE INSERT ON public.comments
  FOR EACH ROW EXECUTE FUNCTION public.reject_banned_author();
CREATE TRIGGER reject_banned_author BEFORE INSERT ON public.shorts_comments
  FOR EACH ROW EXECUTE FUNCTION public.reject_banned_author();
CREATE TRIGGER reject_banned_author BEFORE INSERT ON public.anime_reviews
  FOR EACH ROW EXECUTE FUNCTION public.reject_banned_author();
CREATE TRIGGER reject_banned_author BEFORE INSERT ON public.global_chat_messages
  FOR EACH ROW EXECUTE FUNCTION public.reject_banned_author();
CREATE TRIGGER reject_banned_author BEFORE INSERT ON public.watch_party_messages
  FOR EACH ROW EXECUTE FUNCTION public.reject_banned_author();

CREATE INDEX IF NOT EXISTS user_bans_user_id_expires_at_idx ON public.user_bans (user_id, expires_at DESC);

-- 7. Watch history needs the PIN on accounts that have one -----------------------------------
CREATE OR REPLACE FUNCTION public.pin_session_ok()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT NOT EXISTS (
    SELECT 1 FROM public.pin_lock_credentials c WHERE c.user_id = auth.uid()
  )
  OR EXISTS (
    SELECT 1 FROM public.pin_lock_sessions s
    WHERE s.user_id = auth.uid()
      AND s.expires_at > now()
      AND s.token_hash = encode(sha256(convert_to(COALESCE(
            NULLIF(current_setting('request.headers', true), '')::json ->> 'x-pin-session', ''), 'UTF8')), 'hex')
  )
$function$;

REVOKE EXECUTE ON FUNCTION public.pin_session_ok() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.pin_session_ok() TO authenticated, service_role;

DROP POLICY "Users can view their own watch history" ON public.watch_history;
CREATE POLICY "Users can view their own watch history" ON public.watch_history
  FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()) AND (select public.pin_session_ok()));

-- 8. Push devices must use an official browser notification service --------------------------
CREATE OR REPLACE FUNCTION public.validate_push_endpoint()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
BEGIN
  IF NEW.endpoint !~* '^https://(fcm\.googleapis\.com|android\.googleapis\.com|updates\.push\.services\.mozilla\.com|[a-z0-9-]+\.push\.services\.mozilla\.com|[a-z0-9.-]+\.notify\.windows\.com|[a-z0-9.-]+\.push\.apple\.com)/'
     OR length(NEW.endpoint) > 2048 THEN
    RAISE EXCEPTION 'Unsupported notification service.';
  END IF;
  RETURN NEW;
END $function$;

CREATE TRIGGER validate_push_endpoint
  BEFORE INSERT OR UPDATE OF endpoint ON public.push_subscriptions
  FOR EACH ROW EXECUTE FUNCTION public.validate_push_endpoint();

-- 9. New-episode alert secret lives only in the database -------------------------------------
CREATE TABLE public.push_runtime (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  webhook_secret text NOT NULL DEFAULT (replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', ''))
);
GRANT ALL ON public.push_runtime TO service_role;
ALTER TABLE public.push_runtime ENABLE ROW LEVEL SECURITY;
INSERT INTO public.push_runtime (id) VALUES (1);

CREATE OR REPLACE FUNCTION public.notify_new_episode()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  fn_url text := 'https://yqeurpyiejesyikcpmdy.supabase.co/functions/v1/send-episode-push';
  shared_secret text;
BEGIN
  SELECT webhook_secret INTO shared_secret FROM public.push_runtime WHERE id = 1;
  IF shared_secret IS NULL THEN
    RETURN NEW;
  END IF;
  PERFORM net.http_post(
    url := fn_url,
    headers := jsonb_build_object(
      'Content-Type','application/json',
      'x-webhook-secret', shared_secret
    ),
    body := jsonb_build_object('episode_id', NEW.id)
  );
  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  RETURN NEW;
END;
$function$;