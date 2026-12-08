CREATE TABLE public.global_chat_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  content text NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, DELETE ON public.global_chat_messages TO authenticated;
GRANT ALL ON public.global_chat_messages TO service_role;

ALTER TABLE public.global_chat_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Members can read global chat"
ON public.global_chat_messages
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Members can send their own global chat messages"
ON public.global_chat_messages
FOR INSERT
TO authenticated
WITH CHECK ((SELECT auth.uid()) = user_id);

CREATE POLICY "Members can delete own messages and admins can moderate"
ON public.global_chat_messages
FOR DELETE
TO authenticated
USING ((SELECT auth.uid()) = user_id OR public.has_role((SELECT auth.uid()), 'admin'));

CREATE INDEX global_chat_messages_created_at_idx
ON public.global_chat_messages (created_at DESC);

CREATE INDEX global_chat_messages_user_created_at_idx
ON public.global_chat_messages (user_id, created_at DESC);

CREATE OR REPLACE FUNCTION public.validate_global_chat_message()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.content := btrim(NEW.content);

  IF char_length(NEW.content) NOT BETWEEN 1 AND 1000 THEN
    RAISE EXCEPTION 'Messages must contain between 1 and 1000 characters';
  END IF;

  PERFORM pg_advisory_xact_lock(hashtext(NEW.user_id::text));

  IF EXISTS (
    SELECT 1
    FROM public.global_chat_messages
    WHERE user_id = NEW.user_id
      AND created_at > now() - interval '2 seconds'
  ) THEN
    RAISE EXCEPTION 'Please wait a moment before sending another message';
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER validate_global_chat_message_before_insert
BEFORE INSERT ON public.global_chat_messages
FOR EACH ROW
EXECUTE FUNCTION public.validate_global_chat_message();

ALTER PUBLICATION supabase_realtime ADD TABLE public.global_chat_messages;