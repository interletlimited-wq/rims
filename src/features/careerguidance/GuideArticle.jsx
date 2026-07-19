import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft, ChevronRight, Clock, Tag, Sparkles, Headphones,
  Star, ThumbsUp, MessageSquare, Send, GraduationCap, BookOpen, Lightbulb,
  Compass, FileText, Play, Home,
} from "lucide-react";
import { GUIDES, getGuide } from "./guidesData";

const ICONS = { GraduationCap, BookOpen, Lightbulb, Compass, FileText, Sparkles };

export default function GuideArticle() {
  const { slug } = useParams();
  const guide = getGuide(slug);

  // ---- front-end shells (session-only in the demo) ----
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [helpful, setHelpful] = useState(null);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]); // session-only, not persisted
  const [expertOpen, setExpertOpen] = useState(false);

  if (!guide) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="font-hero text-2xl font-semibold text-ink">Guide not found</h1>
        <p className="text-ink/55 mt-3">That guide doesn't exist or has moved.</p>
        <Link to="/career-guidance" className="inline-flex items-center gap-2 mt-6 text-ember font-medium">
          <ArrowLeft size={16} /> Back to Career Guidance
        </Link>
      </div>
    );
  }

  const Icon = ICONS[guide.icon] || FileText;
  const related = GUIDES.filter((g) => g.slug !== guide.slug && (g.cat === guide.cat || g.tags?.some((t) => guide.tags?.includes(t)))).slice(0, 3);

  function submitComment() {
    if (!comment.trim()) return;
    setComments((c) => [{ id: `c${c.length + 1}`, name: "You", text: comment.trim(), when: "just now" }, ...c]);
    setComment("");
  }

  return (
    <div className="font-sans text-ink bg-white">
      {/* FEATURED HEADER */}
      <header className="relative -mt-[68px] h-[420px] flex items-end text-white overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${guide.gradient}`}>
          <div className="absolute inset-0 opacity-[0.15] pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffffff33 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
        </div>
        <div className="relative w-full max-w-3xl mx-auto px-6 pb-12 pt-[68px]">
          {/* breadcrumbs */}
          <nav className="flex items-center gap-1.5 text-xs text-white/60 mb-5">
            <Link to="/" className="hover:text-white inline-flex items-center gap-1"><Home size={12} /> Home</Link>
            <ChevronRight size={12} />
            <Link to="/career-guidance" className="hover:text-white">Career Guidance</Link>
            <ChevronRight size={12} />
            <span className="text-white/80">{guide.cat}</span>
          </nav>
          <div className="inline-flex items-center gap-2 text-ember text-[11px] uppercase tracking-wide font-semibold mb-3">
            <Icon size={14} /> {guide.cat}
          </div>
          <h1 className="font-hero text-2xl md:text-[2.1rem] font-semibold leading-snug max-w-2xl">{guide.title}</h1>
          <div className="flex items-center gap-4 mt-4 text-sm text-white/65">
            <span className="inline-flex items-center gap-1.5"><Clock size={14} /> {guide.read}</span>
            <span className="inline-flex items-center gap-1.5"><Sparkles size={14} /> RIMS Guidance</span>
          </div>
        </div>
      </header>

      {/* BODY + SIDEBAR */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid lg:grid-cols-[1fr_300px] gap-12">
        {/* article body */}
        <article className="min-w-0">
          <p className="text-lg text-ink/70 leading-relaxed border-l-2 border-ember pl-4 mb-8">{guide.excerpt}</p>

          {guide.body.map((block, i) => {
            if (block.type === "h") return <h2 key={i} className="font-hero text-xl font-semibold text-ink mt-8 mb-3">{block.text}</h2>;
            if (block.type === "list") return (
              <ul key={i} className="my-4 space-y-2">
                {block.items.map((it, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-ink/75 leading-relaxed">
                    <ChevronRight size={16} className="text-ember mt-1 shrink-0" /> <span>{it}</span>
                  </li>
                ))}
              </ul>
            );
            if (block.type === "video") return (
              <div key={i} className="my-6 rounded-xl overflow-hidden bg-ink relative aspect-video grid place-items-center">
                <div className="text-center text-white/70">
                  <span className="h-14 w-14 rounded-full bg-white/10 grid place-items-center mx-auto"><Play size={22} /></span>
                  <p className="text-sm mt-3">{block.caption || "Video"}</p>
                </div>
              </div>
            );
            return <p key={i} className="text-ink/75 leading-relaxed my-4">{block.text}</p>;
          })}

          {/* tags */}
          <div className="flex flex-wrap items-center gap-2 mt-10 pt-6 border-t border-ink/10">
            <Tag size={15} className="text-ink/40" />
            {guide.tags?.map((t) => (
              <span key={t} className="rounded-full bg-navy/5 text-navy text-xs px-3 py-1">{t}</span>
            ))}
          </div>

          {/* rating + helpful (shells) */}
          <div className="mt-8 rounded-2xl border border-ink/10 bg-slate-50 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-medium text-ink">Was This Guide Helpful?</div>
                <div className="flex items-center gap-3 mt-3">
                  <button onClick={() => setHelpful("yes")} className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm transition-colors ${helpful === "yes" ? "border-navy bg-navy text-white" : "border-ink/15 text-ink/60 hover:bg-white"}`}>
                    <ThumbsUp size={14} /> Yes
                  </button>
                  <button onClick={() => setHelpful("no")} className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm transition-colors ${helpful === "no" ? "border-navy bg-navy text-white" : "border-ink/15 text-ink/60 hover:bg-white"}`}>
                    <ThumbsUp size={14} className="rotate-180" /> No
                  </button>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium text-ink">Rate it</div>
                <div className="flex items-center gap-1 mt-3">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} onMouseEnter={() => setHoverRating(n)} onMouseLeave={() => setHoverRating(0)} onClick={() => setRating(n)}>
                      <Star size={22} className={(hoverRating || rating) >= n ? "fill-ember text-ember" : "text-ink/20"} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* comments (shell, session-only) */}
          <div className="mt-10">
            <h3 className="font-hero text-lg font-semibold text-ink flex items-center gap-2"><MessageSquare size={18} /> Comments</h3>
            <div className="mt-4 flex gap-3">
              <input value={comment} onChange={(e) => setComment(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submitComment()}
                placeholder="Share a thought or question..." className="flex-1 rounded-lg border border-ink/15 px-4 py-2.5 text-sm focus:border-navy outline-none" />
              <button onClick={submitComment} className="inline-flex items-center gap-1.5 rounded-lg bg-navy text-white px-4 py-2.5 text-sm font-medium hover:bg-navy-800">
                <Send size={15} /> Post
              </button>
            </div>
            <p className="text-xs text-ink/40 mt-2">Comments are not saved yet - this is a preview of the experience.</p>
            <div className="mt-5 space-y-4">
              {comments.map((c) => (
                <div key={c.id} className="flex gap-3">
                  <div className="h-9 w-9 rounded-full bg-navy/10 text-navy grid place-items-center text-sm font-semibold shrink-0">{c.name[0]}</div>
                  <div>
                    <div className="text-sm"><span className="font-medium text-ink">{c.name}</span> <span className="text-ink/40 text-xs">{c.when}</span></div>
                    <p className="text-sm text-ink/70 mt-0.5">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* sidebar */}
        <aside className="space-y-6">
          {/* Ask AI / Ask Expert */}
          <div className="rounded-2xl border border-ink/10 bg-white p-5 lg:sticky lg:top-24">
            <div className="font-hero text-base font-semibold text-ink">Need More Help?</div>
            <p className="text-sm text-ink/55 mt-1.5 leading-relaxed">Get tailored guidance or talk to someone.</p>
            <Link to="/career-guidance#guide" className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-navy text-white px-4 py-2.5 text-sm font-medium hover:bg-navy-800 transition-colors">
              <Sparkles size={15} /> Ask the AI Guide
            </Link>
            <button onClick={() => setExpertOpen(true)} className="mt-2.5 w-full inline-flex items-center justify-center gap-2 rounded-lg border border-ink/15 text-ink/70 px-4 py-2.5 text-sm font-medium hover:bg-slate-50 transition-colors">
              <Headphones size={15} /> Ask an Expert
            </button>
            {expertOpen && (
              <div className="mt-3 rounded-lg bg-slate-50 border border-ink/10 p-3 text-xs text-ink/55">
                Live expert support is coming soon. Leave your question in the comments and our team will follow up.
              </div>
            )}
          </div>

          {/* related */}
          {related.length > 0 && (
            <div className="rounded-2xl border border-ink/10 bg-white p-5">
              <div className="font-hero text-base font-semibold text-ink mb-3">Related Guides</div>
              <div className="space-y-3">
                {related.map((r) => {
                  const RI = ICONS[r.icon] || FileText;
                  return (
                    <Link key={r.slug} to={`/career-guidance/guides/${r.slug}`} className="group flex gap-3 items-start">
                      <span className="h-9 w-9 rounded-lg bg-navy/5 text-navy grid place-items-center shrink-0 group-hover:bg-navy group-hover:text-white transition-colors"><RI size={16} /></span>
                      <div>
                        <div className="text-sm font-medium text-ink leading-snug group-hover:text-navy">{r.title}</div>
                        <div className="text-xs text-ink/40 mt-0.5">{r.read}</div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* back to guides */}
      <div className="max-w-6xl mx-auto px-6 pb-16">
        <Link to="/career-guidance" className="inline-flex items-center gap-2 text-sm font-medium text-ink/60 hover:text-navy">
          <ArrowLeft size={16} /> Back to All Guides
        </Link>
      </div>
    </div>
  );
}
