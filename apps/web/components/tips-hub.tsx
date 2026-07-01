"use client";

import { MessageSquare, Mic2, Play, Send } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge, Button, Card } from "./ui";

const posts = [
  {
    id: "daily-repair",
    type: "Daily tip",
    title: "Repair quickly after small misunderstandings",
    date: "Today",
    duration: "3 min read",
    summary: "Healthy couples do not avoid every disagreement. They learn to return with humility, clarity, and a willingness to understand.",
    prompt: "Where can you choose repair instead of distance today?",
    comments: [
      { author: "Amara", body: "This is a good reminder that repair can be simple and still meaningful." },
      { author: "Daniel", body: "I like the idea of naming the misunderstanding early." }
    ]
  },
  {
    id: "listening-podcast",
    type: "Podcast",
    title: "Listening without preparing your defence",
    date: "Yesterday",
    duration: "12 min listen",
    summary: "A short reflection on how presence changes difficult conversations and helps partners feel safer.",
    prompt: "What would change if you listened first for meaning?",
    comments: [{ author: "Maya", body: "The phrase 'listen for meaning' is staying with me." }]
  },
  {
    id: "shared-rhythm",
    type: "Daily tip",
    title: "Create one small shared rhythm",
    date: "2 days ago",
    duration: "4 min read",
    summary: "Consistency is often built through small predictable habits: a check-in, a walk, a weekly plan, or an honest pause.",
    prompt: "What rhythm would help you build trust slowly?",
    comments: []
  }
];

type Comment = {
  author: string;
  body: string;
};

export function TipsHub({ displayName }: { displayName: string }) {
  const [activeId, setActiveId] = useState(posts[0].id);
  const [draft, setDraft] = useState("");
  const [commentsByPost, setCommentsByPost] = useState<Record<string, Comment[]>>(() =>
    Object.fromEntries(posts.map((post) => [post.id, post.comments]))
  );
  const activePost = useMemo(() => posts.find((post) => post.id === activeId) ?? posts[0], [activeId]);
  const activeComments = commentsByPost[activePost.id] ?? [];

  const addComment = () => {
    const body = draft.trim();
    if (!body) return;
    setCommentsByPost((current) => ({
      ...current,
      [activePost.id]: [...(current[activePost.id] ?? []), { author: displayName, body }]
    }));
    setDraft("");
  };

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_380px]">
      <div className="grid gap-5">
        <Card className="bg-cream">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge tone="warning">{activePost.type}</Badge>
            <span className="text-sm font-semibold text-ink/60">{activePost.date} - {activePost.duration}</span>
          </div>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight">{activePost.title}</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-ink/75">{activePost.summary}</p>
          <p className="mt-5 rounded-md bg-white p-4 text-sm font-semibold text-ink/75">{activePost.prompt}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button>
              {activePost.type === "Podcast" ? <Play className="mr-2 h-4 w-4" /> : <MessageSquare className="mr-2 h-4 w-4" />}
              {activePost.type === "Podcast" ? "Play episode" : "Read tip"}
            </Button>
            <Button variant="secondary">
              <Mic2 className="mr-2 h-4 w-4" />
              Save for later
            </Button>
          </div>
        </Card>

        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <Badge>Community comments</Badge>
              <h3 className="mt-3 text-xl font-semibold">{activeComments.length} comments</h3>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {activeComments.length ? activeComments.map((comment, index) => (
              <div className="rounded-md border border-ink/10 p-3" key={`${comment.author}-${index}`}>
                <p className="text-sm font-semibold">{comment.author}</p>
                <p className="mt-1 text-sm leading-6 text-ink/70">{comment.body}</p>
              </div>
            )) : <p className="rounded-md bg-cream p-4 text-sm text-ink/70">No comments yet. Start the reflection.</p>}
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <textarea
              className="min-h-24 flex-1 rounded-md border border-ink/15 px-3 py-2 text-sm outline-none focus:border-coral"
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Share a respectful thought or reflection"
              value={draft}
            />
            <button
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-ink px-5 py-2 text-sm font-semibold text-white transition hover:bg-black"
              onClick={addComment}
              type="button"
            >
              <Send className="mr-2 h-4 w-4" />
              Comment
            </button>
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="text-xl font-semibold">Daily tips and podcast</h3>
        <p className="mt-2 text-sm text-ink/70">Marriage, dating, communication, readiness, and relationship growth content can be published here daily.</p>
        <div className="mt-5 space-y-3">
          {posts.map((post) => (
            <button
              className={`w-full rounded-md border px-3 py-3 text-left transition ${post.id === activeId ? "border-coral bg-coral/8" : "border-ink/10 bg-white hover:border-coral/50"}`}
              key={post.id}
              onClick={() => setActiveId(post.id)}
              type="button"
            >
              <span className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-coral">{post.type}</span>
                <span className="text-xs text-ink/50">{post.duration}</span>
              </span>
              <span className="mt-2 block font-semibold">{post.title}</span>
              <span className="mt-1 block text-sm text-ink/60">{post.date}</span>
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
