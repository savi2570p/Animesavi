import { FormEvent, KeyboardEvent, useEffect, useId, useRef, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Loader2, MessagesSquare, Send, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { SEO } from '@/components/SEO';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  canDeleteGlobalChatMessage,
  GLOBAL_CHAT_MAX_LENGTH,
  GLOBAL_CHAT_MESSAGE_LIMIT,
  GlobalChatMessage,
  latestGlobalChatMessages,
  normalizeGlobalChatMessage,
} from '@/lib/globalChat';
import { isCommentClean } from '@/lib/profanityFilter';

async function fetchGlobalChatMessages(): Promise<GlobalChatMessage[]> {
  const { data, error } = await supabase
    .from('global_chat_messages')
    .select('id,user_id,content,created_at,profile:profiles!global_chat_messages_user_id_fkey(username,avatar_url)')
    .order('created_at', { ascending: false })
    .limit(GLOBAL_CHAT_MESSAGE_LIMIT);

  if (error) throw error;
  return latestGlobalChatMessages((data ?? []) as GlobalChatMessage[]);
}

function messageTimestamp(value: string) {
  return new Date(value).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export default function GlobalChat() {
  const { user, isAdmin, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const instanceId = useId();
  const [draft, setDraft] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [connection, setConnection] = useState<'connecting' | 'live' | 'reconnecting'>('connecting');
  const listRef = useRef<HTMLDivElement>(null);
  const stickToBottomRef = useRef(true);
  const realtimeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const queryKey = ['global-chat', user?.id] as const;
  const messagesQuery = useQuery({
    queryKey,
    queryFn: fetchGlobalChatMessages,
    enabled: !!user,
    staleTime: 30_000,
  });
  const messages = messagesQuery.data ?? [];

  useEffect(() => {
    if (!user) return;

    const invalidate = () => {
      if (realtimeTimerRef.current) return;
      realtimeTimerRef.current = setTimeout(() => {
        realtimeTimerRef.current = null;
        void queryClient.invalidateQueries({ queryKey: ['global-chat', user.id] });
      }, 150);
    };

    let hasSubscribed = false;
    const channel = supabase
      .channel(`global-chat-${instanceId}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'global_chat_messages' }, invalidate)
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'global_chat_messages' }, invalidate)
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          setConnection('live');
          if (hasSubscribed) invalidate();
          hasSubscribed = true;
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
          setConnection('reconnecting');
        }
      });

    return () => {
      if (realtimeTimerRef.current) clearTimeout(realtimeTimerRef.current);
      realtimeTimerRef.current = null;
      void supabase.removeChannel(channel);
    };
  }, [user, queryClient, instanceId]);

  useEffect(() => {
    if (!stickToBottomRef.current || !listRef.current) return;
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages.length]);

  const sendMessage = async () => {
    if (!user || isSending) return;
    const normalized = normalizeGlobalChatMessage(draft);
    if (!normalized.success) {
      toast.error(normalized.error);
      return;
    }
    if (!isCommentClean(normalized.content)) {
      toast.error('This message contains blocked content.');
      return;
    }

    setIsSending(true);
    try {
      const { error } = await supabase.from('global_chat_messages').insert({
        user_id: user.id,
        content: normalized.content,
      });
      if (error) throw error;
      setDraft('');
      stickToBottomRef.current = true;
      await queryClient.invalidateQueries({ queryKey: ['global-chat', user.id] });
    } catch (error) {
      const message = error instanceof Error ? error.message : '';
      toast.error(message.includes('wait a moment') ? 'Please wait a moment before sending another message.' : 'Message could not be sent. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void sendMessage();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void sendMessage();
    }
  };

  const deleteMessage = async () => {
    if (!deleteId || !user) return;
    setIsDeleting(true);
    try {
      const { error } = await supabase.from('global_chat_messages').delete().eq('id', deleteId);
      if (error) throw error;
      queryClient.setQueryData<GlobalChatMessage[]>(queryKey, (current) => current?.filter((message) => message.id !== deleteId) ?? []);
      setDeleteId(null);
      toast.success('Message deleted');
    } catch {
      toast.error('Message could not be deleted. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  if (authLoading) {
    return <div className="min-h-[50vh] grid place-items-center"><Loader2 className="h-7 w-7 animate-spin text-primary" /></div>;
  }
  if (!user) return <Navigate to="/auth" replace state={{ from: '/global-chat' }} />;

  return (
    <div className="container max-w-4xl py-6 md:py-10">
      <SEO title="Global Chat | AnimeSavi+" description="Chat with other AnimeSavi+ members." path="/global-chat" />
      <Button variant="ghost" size="sm" className="-ml-2 mb-4" onClick={() => navigate('/profile')}>
        <ArrowLeft />Account
      </Button>
      <header className="border-b border-border pb-6">
        <p className="text-xs text-primary font-semibold mb-2">AnimeSavi+ Community</p>
        <h1 className="font-heading text-3xl md:text-4xl font-bold flex items-center gap-3">
          <MessagesSquare className="h-7 w-7 text-primary shrink-0" />Global Chat
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">Talk with other members in one shared conversation.</p>
      </header>

      <section aria-label="Global Chat conversation" className="mt-6 rounded-xl border border-border bg-card overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
          <p className="text-sm font-medium">Community conversation</p>
          <span className="flex items-center gap-2 text-xs text-muted-foreground" role="status">
            <span className={`h-1.5 w-1.5 rounded-full ${connection === 'live' ? 'bg-primary' : 'bg-muted-foreground'}`} />
            {connection === 'live' ? 'Live' : connection === 'connecting' ? 'Connecting…' : 'Reconnecting…'}
          </span>
        </div>

        <div
          ref={listRef}
          className="h-[52vh] min-h-[320px] max-h-[560px] overflow-y-auto overscroll-contain"
          onScroll={(event) => {
            const element = event.currentTarget;
            stickToBottomRef.current = element.scrollHeight - element.scrollTop - element.clientHeight < 96;
          }}
          aria-live="polite"
          aria-label="Chat messages"
        >
          {messagesQuery.isLoading ? (
            <div className="h-full grid place-items-center text-sm text-muted-foreground"><Loader2 className="h-5 w-5 animate-spin mr-2" />Loading messages…</div>
          ) : messagesQuery.isError ? (
            <div className="h-full grid place-items-center p-6 text-center">
              <div>
                <p className="text-sm font-medium">Messages could not be loaded</p>
                <p className="text-xs text-muted-foreground mt-1">Check your connection and try again.</p>
                <Button variant="outline" size="sm" className="mt-4" onClick={() => void messagesQuery.refetch()}>Try again</Button>
              </div>
            </div>
          ) : messages.length === 0 ? (
            <div className="h-full grid place-items-center p-6 text-center">
              <div>
                <MessagesSquare className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm font-medium">Start the conversation</p>
                <p className="text-xs text-muted-foreground mt-1">Be the first member to say hello.</p>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-border/70">
              {messages.map((message) => {
                const name = message.profile?.username || 'Member';
                return (
                  <article key={message.id} className="group flex gap-3 px-4 py-4 sm:px-5">
                    <Avatar className="h-9 w-9 shrink-0">
                      <AvatarImage src={message.profile?.avatar_url || undefined} alt="" className="object-cover" />
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">{name.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <p className="text-sm font-semibold break-words">{name}{message.user_id === user.id && <span className="text-xs font-normal text-muted-foreground ml-1.5">You</span>}</p>
                        <time dateTime={message.created_at} className="text-[11px] text-muted-foreground">{messageTimestamp(message.created_at)}</time>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground/90 whitespace-pre-wrap break-words [overflow-wrap:anywhere]">{message.content}</p>
                    </div>
                    {canDeleteGlobalChatMessage(message.user_id, user.id, isAdmin) && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive"
                        aria-label={`Delete message from ${name}`}
                        title="Delete message"
                        onClick={() => setDeleteId(message.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="border-t border-border p-3 sm:p-4">
          <div className="flex items-end gap-2">
            <Textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Write a message…"
              aria-label="Message"
              rows={1}
              maxLength={GLOBAL_CHAT_MAX_LENGTH}
              disabled={isSending}
              className="min-h-11 max-h-32 resize-none bg-background py-3"
            />
            <Button type="submit" disabled={isSending || !draft.trim()} className="h-11 shrink-0">
              {isSending ? <Loader2 className="animate-spin" /> : <Send />}
              <span className="hidden sm:inline">{isSending ? 'Sending…' : 'Send'}</span>
            </Button>
          </div>
          <div className="mt-2 flex items-center justify-between gap-3 text-[11px] text-muted-foreground">
            <p className="hidden sm:block">Enter to send · Shift + Enter for a new line</p>
            <p className="sm:hidden">Be respectful to other members.</p>
            <Link to="/chat-rules" className="underline underline-offset-2 hover:text-foreground">Chat rules</Link>
            <p className="ml-auto tabular-nums">{draft.length}/{GLOBAL_CHAT_MAX_LENGTH}</p>
          </div>
        </form>
      </section>

      <AlertDialog open={!!deleteId} onOpenChange={(open) => { if (!open && !isDeleting) setDeleteId(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this message?</AlertDialogTitle>
            <AlertDialogDescription>This removes the message from Global Chat for everyone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90" disabled={isDeleting} onClick={(event) => { event.preventDefault(); void deleteMessage(); }}>
              {isDeleting ? 'Deleting…' : 'Delete message'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
