import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ScrollText } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { GLOBAL_CHAT_MAX_LENGTH, GLOBAL_CHAT_MESSAGE_LIMIT } from '@/lib/globalChat';

const allowed = [
  'Talking about anime, episodes, characters, recommendations and what you are watching.',
  'Friendly conversation with other members, questions and helpful answers.',
  'Feedback about AnimeSavi+ and reporting problems you notice.',
  'Disagreeing politely. Different opinions about a show are welcome.',
];

const notAllowed = [
  'Insults, harassment, hate speech or threats towards anyone.',
  'Sexual or graphic content, and anything unsuitable for younger members.',
  'Spam, repeated messages, advertising, or links to promote other sites or channels.',
  'Spoilers without a clear warning at the start of the message.',
  'Sharing personal information — yours or anyone else’s — such as phone numbers, addresses or passwords.',
  'Pretending to be an admin, staff member or another member.',
];

const moderation = [
  'Messages with blocked words are stopped automatically before they are sent.',
  'Every member can delete their own messages at any time.',
  'Admins can delete any message that breaks these rules. A deleted message disappears for everyone.',
  'Admins can review the full chat history, including messages older than what members see.',
  'Repeatedly breaking the rules can lead to losing access to community features.',
];

const limits = [
  `Messages can be up to ${GLOBAL_CHAT_MAX_LENGTH.toLocaleString()} characters.`,
  'There is a short pause between messages to keep the chat readable.',
  `Members see the latest ${GLOBAL_CHAT_MESSAGE_LIMIT} messages.`,
  'Only signed-in members can read or send messages.',
];

function RuleSection({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="py-6 border-b border-border last:border-b-0">
      <h2 className="font-heading text-lg font-semibold mb-3">{title}</h2>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ChatRules() {
  const navigate = useNavigate();
  return (
    <div className="container max-w-4xl py-6 md:py-10">
      <SEO title="Chat Rules | AnimeSavi+" description="What is allowed in AnimeSavi+ Global Chat and how admins moderate it." path="/chat-rules" />
      <Button variant="ghost" size="sm" className="-ml-2 mb-4" onClick={() => navigate('/profile')}>
        <ArrowLeft />Account
      </Button>
      <header className="border-b border-border pb-6">
        <p className="text-xs text-primary font-semibold mb-2">AnimeSavi+ Community</p>
        <h1 className="font-heading text-3xl md:text-4xl font-bold flex items-center gap-3">
          <ScrollText className="h-7 w-7 text-primary shrink-0" />Chat Rules
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">Global Chat is one shared conversation for every member. These rules keep it friendly for everyone.</p>
      </header>

      <RuleSection title="What’s allowed" items={allowed} />
      <RuleSection title="What’s not allowed" items={notAllowed} />
      <RuleSection title="How admins moderate" items={moderation} />
      <RuleSection title="Good to know" items={limits} />

      <div className="pt-6">
        <Button asChild><Link to="/global-chat">Open Global Chat</Link></Button>
      </div>
    </div>
  );
}
