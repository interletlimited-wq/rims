import { useState, useRef, useEffect } from "react";
import { useStore, selectors } from "../../store/store";
import { PageHeader, EmptyState } from "../../components/ui";
import { Hash, Send, Users, MessageCircle } from "lucide-react";

// deterministic id for a 1:1 thread between two innovator ids
const dmId = (a, b) => "dm_" + [a, b].sort().join("_");

export default function Chat() {
  const { state, dispatch } = useStore();
  const me = state.innovators.find((i) => i.id === selectors.currentAccount(state)?.innovatorId);
  const [active, setActive] = useState(null); // threadId
  const [text, setText] = useState("");
  const endRef = useRef(null);

  if (!me) return <EmptyState title="No profile" />;
  if (me.status !== "approved") return <EmptyState title="Locked until approved" hint="Chat is available to approved hub members." />;

  const hubChannel = (state.threads || []).find((t) => t.kind === "channel" && t.hubId === me.hubId);
  // approved peers in same hub (for DMs)
  const conns = (state.connections || []).filter((c) => c.status === "accepted" && (c.from === me.id || c.to === me.id));
  const connectedIds = new Set(conns.map((c) => (c.from === me.id ? c.to : c.from)));
  const peers = state.innovators.filter((i) => i.status === "approved" && i.id !== me.id && (i.hubId === me.hubId || connectedIds.has(i.id)));

  const activeId = active || hubChannel?.id;
  const messages = (state.messages || []).filter((m) => m.threadId === activeId).sort((a, b) => new Date(a.ts) - new Date(b.ts));

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages.length, activeId]);

  const openDM = (peer) => {
    const id = dmId(me.id, peer.id);
    dispatch({ type: "START_THREAD", thread: { id, kind: "dm", a: me.id, b: peer.id, name: peer.name } });
    setActive(id);
  };

  const send = () => {
    if (!text.trim()) return;
    dispatch({ type: "SEND_MESSAGE", threadId: activeId, senderId: me.id, senderName: me.name, body: text.trim() });
    setText("");
  };

  const activeThread = (state.threads || []).find((t) => t.id === activeId);
  const title = activeThread?.kind === "channel" ? activeThread.name : (peers.find((p) => dmId(me.id, p.id) === activeId)?.name || "Conversation");

  return (
    <div>
      <PageHeader title="Messages" subtitle="Chat with your hub - public channel and private messages." />
      <div className="card overflow-hidden" style={{ height: "calc(100vh - 220px)" }}>
        <div className="grid grid-cols-12 h-full">
          {/* sidebar */}
          <div className="col-span-4 border-r border-slate-200 overflow-y-auto">
            <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Channels</div>
            {hubChannel && (
              <button onClick={() => setActive(hubChannel.id)} className={`w-full text-left px-3 py-2.5 flex items-center gap-2 text-sm ${activeId === hubChannel.id ? "bg-navy-50 text-navy font-semibold" : "text-slate-600 hover:bg-slate-50"}`}>
                <Hash size={15} /> {hubChannel.name}
              </button>
            )}
            <div className="px-3 py-2 mt-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Direct messages</div>
            {peers.length === 0 ? <p className="px-3 text-xs text-slate-400">No other approved members yet.</p> : peers.map((p) => {
              const id = dmId(me.id, p.id);
              return (
                <button key={p.id} onClick={() => openDM(p)} className={`w-full text-left px-3 py-2.5 flex items-center gap-2 text-sm ${activeId === id ? "bg-navy-50 text-navy font-semibold" : "text-slate-600 hover:bg-slate-50"}`}>
                  <span className="h-6 w-6 rounded-full bg-slate-200 grid place-items-center text-xs font-bold text-slate-600">{p.name.charAt(0)}</span>
                  {p.name}
                </button>
              );
            })}
          </div>

          {/* conversation */}
          <div className="col-span-8 flex flex-col">
            <div className="px-4 py-3 border-b border-slate-200 flex items-center gap-2 font-semibold text-navy">
              {activeThread?.kind === "channel" ? <Hash size={16} /> : <MessageCircle size={16} />} {title}
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
              {messages.length === 0 ? <p className="text-sm text-slate-400 text-center mt-8">No messages yet. Say hello.</p> : messages.map((m) => {
                const mine = m.senderId === me.id;
                return (
                  <div key={m.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[70%] rounded-2xl px-3.5 py-2 ${mine ? "bg-navy text-white" : "bg-white border border-slate-200 text-slate-700"}`}>
                      {!mine && <div className="text-[11px] font-semibold text-accent mb-0.5">{m.senderName}</div>}
                      <div className="text-sm">{m.body}</div>
                      <div className={`text-[10px] mt-1 ${mine ? "text-white/60" : "text-slate-400"}`}>{new Date(m.ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>
                    </div>
                  </div>
                );
              })}
              <div ref={endRef} />
            </div>
            <div className="p-3 border-t border-slate-200 flex gap-2">
              <input className="input flex-1" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder={`Message ${title}…`} />
              <button className="btn-primary" onClick={send}><Send size={16} /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
