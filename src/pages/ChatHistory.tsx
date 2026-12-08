import { FormEvent, useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, ChevronLeft, ChevronRight, History, Loader2, Search, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { SEO } from '@/components/SEO';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
  chatHistoryPageCount,
  chatHistoryRange,
  chatHistorySearchPattern,
  GlobalChatMessage,
} from '@/lib/globalChat';

type SortOrder = 'newest' | 'oldest';

async function fetchChatHistory(page: number, sort: SortOrder, search: string) {
  const { from, to } = chatHistoryRange(page);
  let query = supabase
    .from('global_chat_messages')
    .select('id,user_id,content,created_at,profile:profiles!global_chat_messages_user_id_fkey(username,avatar_url)', { count: 'exact' })
    .order('created_at', { ascending: sort === 'oldest' })
    .order('id', { ascending: true })
    .range(from, to);
  const pattern = chatHistorySearchPattern(search);
  if (pattern) query = query.ilike('content', pattern);

  const { data, error, count } = await query;
  // Asking for a page past the end is not a failure: report the real total so the page can step back.
  if (error && error.code !== 'PGRST103') throw error;
  return { messages: (data ?? []) as GlobalChatMessage[], total: count ?? 0 };
}

function fullTimestamp(value: string) {
  return new Date(value).toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export default function ChatHistory() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [params, setParams] = useSearchParams();
  const sort: SortOrder = params.get('sort') === 'oldest' ? 'oldest' : 'newest';
  const search = params.get('q') ?? '';
  const { page } = chatHistoryRange(Number(params.get('page') ?? '1'));
  const [searchDraft, setSearchDraft] = useState(search);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => { setSearchDraft(search); }, [search]);

  const historyQuery = useQuery({
    queryKey: ['global-chat-history', page, sort, search],
    queryFn: () => fetchChatHistory(page, sort, search),
    placeholderData: keepPreviousData,
    staleTime: 15_000,
  });
  const total = historyQuery.data?.total ?? 0;
  const messages = historyQuery.data?.messages ?? [];
  const pageCount = chatHistoryPageCount(total);

  const updateParams = (changes: Record<string, string | null>) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    setParams(next, { replace: true });
  };

  // Step back when the requested page no longer exists (after deletions or a narrower search).
  useEffect(() => {
    if (historyQuery.data && !historyQuery.isPlaceholderData && page > pageCount) {
      updateParams({ page: pageCount > 1 ? String(pageCount) : null });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [historyQuery.data, historyQuery.isPlaceholderData, page, pageCount]);

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    updateParams({ q: searchDraft.trim() || null, page: null });
  };

  const goToPage = (target: number) => {
    updateParams({ page: target > 1 ? String(target) : null });
    window.scrollTo({ top: 0 });
  };

  const deleteMessage = async () => {
    if (!deleteId) return;
    setIsDeleting(true);
    try {
      const { data, error } = await supabase.from('global_chat_messages').delete().eq('id', deleteId).select('id');
      if (error) throw error;
      if (!data?.length) throw new Error('not deleted');
      setDeleteId(null);
      toast.success('Message deleted');
      await queryClient.invalidateQueries({ queryKey: ['global-chat-history'] });
      void queryClient.invalidateQueries({ queryKey: ['global-chat'] });
    } catch {
      toast.error('Message could not be deleted. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="container max-w-4xl py-6 md:py-10">
      <SEO title="Chat History | AnimeSavi+" description="Admin view of all Global Chat messages." path="/chat-history" />
      <Button variant="ghost" size="sm" className="-ml-2 mb-4" onClick={() => navigate('/profile')}>
        <ArrowLeft />Account
      </Button>
      <header className="border-b border-border pb-6">
        <p className="text-xs text-primary font-semibold mb-2">Admin only</p>
        <h1 className="font-heading text-3xl md:text-4xl font-bold flex items-center gap-3">
          <History className="h-7 w-7 text-primary shrink-0" />Chat History
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">Every message sent in Global Chat, including ones older than the latest 200 members see.</p>
      </header>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 py-5">
        <form onSubmit={handleSearch} className="flex flex-1 gap-2" role="search">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <Input
              value={searchDraft}
              onChange={(event) => setSearchDraft(event.target.value)}
              placeholder="Search message text…"
              aria-label="Search messages"
              maxLength={100}
              className="h-10 pl-9 bg-card"
            />
          </div>
          <Button type="submit" variant="outline" className="h-10">Search</Button>
          {search && <Button type="button" variant="ghost" className="h-10" onClick={() => updateParams({ q: null, page: null })}>Clear</Button>}
        </form>
        <div className="flex gap-1" role="group" aria-label="Sort messages">
          {(['newest', 'oldest'] as const).map((option) => (
            <Button
              key={option}
              type="button"
              size="sm"
              variant={sort === option ? 'default' : 'outline'}
              aria-pressed={sort === option}
              onClick={() => updateParams({ sort: option === 'oldest' ? 'oldest' : null, page: null })}
            >
              {option === 'newest' ? 'Newest' : 'Oldest'}
            </Button>
          ))}
        </div>
      </div>

      <section aria-label="Chat history messages" className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
          <p className="text-sm font-medium" role="status">
            {historyQuery.isLoading ? 'Loading…' : `${total.toLocaleString()} ${total === 1 ? 'message' : 'messages'}${search ? ` matching “${search}”` : ''}`}
          </p>
          <span className="flex items-center gap-2 text-xs text-muted-foreground tabular-nums">
            {historyQuery.isFetching && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            Page {Math.min(page, pageCount)} of {pageCount}
          </span>
        </div>

        {historyQuery.isLoading ? (
          <div className="min-h-[240px] grid place-items-center text-sm text-muted-foreground">
            <span className="flex items-center"><Loader2 className="h-5 w-5 animate-spin mr-2" />Loading messages…</span>
          </div>
        ) : historyQuery.isError ? (
          <div className="min-h-[240px] grid place-items-center p-6 text-center">
            <div>
              <p className="text-sm font-medium">Messages could not be loaded</p>
              <p className="text-xs text-muted-foreground mt-1">Check your connection and try again.</p>
              <Button variant="outline" size="sm" className="mt-4" onClick={() => void historyQuery.refetch()}>Try again</Button>
            </div>
          </div>
        ) : messages.length === 0 ? (
          <div className="min-h-[240px] grid place-items-center p-6 text-center">
            <div>
              <History className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm font-medium">{search ? 'No messages match this search' : 'No messages yet'}</p>
              <p className="text-xs text-muted-foreground mt-1">{search ? 'Try a different word or clear the search.' : 'Messages appear here once members start chatting.'}</p>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-border/70">
            {messages.map((message) => {
              const name = message.profile?.username || 'Member';
              return (
                <article key={message.id} className="flex gap-3 px-4 py-4 sm:px-5">
                  <Avatar className="h-9 w-9 shrink-0">
                    <AvatarImage src={message.profile?.avatar_url || undefined} alt="" className="object-cover" />
                    <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">{name.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <p className="text-sm font-semibold break-words">{name}</p>
                      <time dateTime={message.created_at} className="text-[11px] text-muted-foreground">{fullTimestamp(message.created_at)}</time>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground/90 whitespace-pre-wrap break-words [overflow-wrap:anywhere]">{message.content}</p>
                  </div>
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
                </article>
              );
            })}
          </div>
        )}
      </section>

      {pageCount > 1 && (
        <nav aria-label="Chat history pages" className="flex items-center justify-between gap-3 pt-5">
          <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => goToPage(page - 1)}><ChevronLeft />Previous</Button>
          <span className="text-xs text-muted-foreground tabular-nums">Page {Math.min(page, pageCount)} of {pageCount}</span>
          <Button variant="outline" size="sm" disabled={page >= pageCount} onClick={() => goToPage(page + 1)}>Next<ChevronRight /></Button>
        </nav>
      )}

      <AlertDialog open={!!deleteId} onOpenChange={(open) => { if (!open && !isDeleting) setDeleteId(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this message?</AlertDialogTitle>
            <AlertDialogDescription>This permanently removes the message from Global Chat and from this history.</AlertDialogDescription>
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
