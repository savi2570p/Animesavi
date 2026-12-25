ALTER TABLE public.unlock_tokens ADD COLUMN once_per_account boolean NOT NULL DEFAULT false;
CREATE TABLE public.account_token_redemptions (
 token_id uuid NOT NULL,
 user_id uuid NOT NULL,
 expires_at bigint NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY (token_id, user_id)
);
CREATE INDEX account_token_redemptions_user_idx ON public.account_token_redemptions(user_id);
GRANT ALL ON public.account_token_redemptions TO service_role;
ALTER TABLE public.account_token_redemptions ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.account_token_redemptions IS 'Private durable first-redemption ledger; retained independently of user-clearable token_usage.';
CREATE OR REPLACE FUNCTION public.redeem_unlock_token(_token text, _user_id uuid DEFAULT NULL::uuid, _user_agent text DEFAULT NULL::text)
RETURNS TABLE(id uuid, duration_hours integer, expires_at bigint)
LANGUAGE plpgsql SECURITY DEFINER SET search_path TO public
AS $$
DECLARE _tok RECORD; _expiry bigint;
BEGIN
 SELECT t.id,t.duration_hours,t.once_per_account INTO _tok FROM public.unlock_tokens t
 WHERE t.token=_token AND t.is_active AND t.token <> '__system_toggle__' LIMIT 1 FOR UPDATE;
 IF _tok.id IS NULL THEN RETURN; END IF;
 IF _tok.once_per_account THEN
  IF _user_id IS NULL THEN RAISE EXCEPTION 'Sign in to redeem this one-month token.' USING ERRCODE='PT401'; END IF;
  SELECT r.expires_at INTO _expiry FROM public.account_token_redemptions r WHERE r.token_id=_tok.id AND r.user_id=_user_id;
  IF _expiry IS NOT NULL THEN
   IF _expiry <= (extract(epoch FROM now())*1000)::bigint THEN
    RAISE EXCEPTION 'You have already used this one-month token on this account.' USING ERRCODE='PT409';
   END IF;
  ELSE
   _expiry := (extract(epoch FROM now())*1000)::bigint + 720::bigint*3600*1000;
   INSERT INTO public.account_token_redemptions(token_id,user_id,expires_at) VALUES(_tok.id,_user_id,_expiry);
  END IF;
 ELSE
  _expiry := (extract(epoch FROM now())*1000)::bigint + _tok.duration_hours::bigint*3600*1000;
 END IF;
 IF NOT _tok.once_per_account OR NOT EXISTS(SELECT 1 FROM public.token_usage u WHERE u.token_id=_tok.id AND u.user_id=_user_id AND u.expires_at=_expiry) THEN
  INSERT INTO public.token_usage(token_id,user_id,user_agent,expires_at) VALUES(_tok.id,_user_id,_user_agent,_expiry);
 END IF;
 RETURN QUERY SELECT _tok.id, CASE WHEN _tok.once_per_account THEN 720 ELSE _tok.duration_hours END, _expiry;
END;
$$;
REVOKE ALL ON FUNCTION public.redeem_unlock_token(text,uuid,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.redeem_unlock_token(text,uuid,text) TO service_role;