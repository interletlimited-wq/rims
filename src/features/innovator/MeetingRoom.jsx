import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useStore, selectors } from "../../store/store";
import { EmptyState } from "../../components/ui";
import { Mic, MicOff, Video, VideoOff, MonitorUp, Circle, PhoneOff, MessageSquare, Send, Users2 } from "lucide-react";

export default function MeetingRoom() {
  const { meetingId } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useStore();
  const me = state.innovators.find((i) => i.id === selectors.currentAccount(state)?.innovatorId);
  const meeting = (state.meetings || []).find((m) => m.id === meetingId);

  const [muted, setMuted] = useState(false);
  const [camOff, setCamOff] = useState(true); // simulated: camera off by default
  const [sharing, setSharing] = useState(false);
  const [recording, setRecording] = useState(false);
  const [recSecs, setRecSecs] = useState(0);
  const [chatOpen, setChatOpen] = useState(true);
  const [text, setText] = useState("");
  const endRef = useRef(null);

  // recording timer
  useEffect(() => {
    if (!recording) return;
    const t = setInterval(() => setRecSecs((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [recording]);

  const threadId = meeting ? `mtg_chat_${meeting.id}` : null;
  const messages = (state.messages || []).filter((m) => m.threadId === threadId).sort((a, b) => new Date(a.ts) - new Date(b.ts));
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages.length]);

  if (!me) return <EmptyState title="No profile" />;
  if (!meeting) return <EmptyState title="Meeting not found" action={<button className="btn-primary" onClick={() => navigate("/innovator/meetings")}>Back to Meetings</button>} />;

  // build participant list (host + attendees + externals + me), simulated states
  const nameOf = (id) => state.innovators.find((i) => i.id === id)?.name || id;
  const ids = Array.from(new Set([meeting.hostId, ...(meeting.attendees || []), me.id]));
  const participants = ids.map((id) => ({ id, name: id === me.id ? `${me.name} (you)` : nameOf(id), you: id === me.id }))
    .concat((meeting.externals || []).map((e) => ({ id: e, name: e + " (external)", you: false })));

  const send = () => {
    if (!text.trim()) return;
    dispatch({ type: "SEND_MESSAGE", threadId, senderId: me.id, senderName: me.name, body: text.trim() });
    setText("");
  };
  const leave = () => navigate("/innovator/meetings");
  const fmtSecs = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div className="fixed inset-0 bg-slate-900 text-white flex flex-col z-40">
      {/* top bar */}
      <div className="h-14 px-5 flex items-center justify-between border-b border-white/10 shrink-0">
        <div className="flex items-center gap-3">
          <span className="font-semibold">{meeting.title}</span>
          {recording && <span className="flex items-center gap-1 text-xs bg-red-600/90 rounded-full px-2 py-0.5"><Circle size={8} className="fill-current animate-pulse" /> REC {fmtSecs(recSecs)}</span>}
        </div>
        <div className="flex items-center gap-2 text-xs text-white/60"><Users2 size={14} /> {participants.length} in call</div>
      </div>

      <div className="flex-1 flex min-h-0">
        {/* stage */}
        <div className="flex-1 p-4 overflow-y-auto">
          {sharing && (
            <div className="mb-4 rounded-xl bg-slate-800 border border-white/10 h-64 grid place-items-center">
              <div className="text-center text-white/70"><MonitorUp size={36} className="mx-auto mb-2" /><div className="font-medium">You are sharing your screen</div><div className="text-xs text-white/40 mt-1">(simulated - nothing is actually shared)</div></div>
            </div>
          )}
          <div className={`grid gap-3 ${participants.length <= 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-2 lg:grid-cols-3"}`}>
            {participants.map((p) => (
              <div key={p.id} className="relative rounded-xl bg-slate-800 border border-white/10 aspect-video grid place-items-center overflow-hidden">
                {p.you && !camOff ? (
                  <div className="text-white/40 text-xs">Camera (simulated)</div>
                ) : (
                  <div className="h-16 w-16 rounded-full bg-navy grid place-items-center text-2xl font-bold">{p.name.charAt(0)}</div>
                )}
                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                  <span className="text-xs bg-black/50 rounded px-1.5 py-0.5 truncate max-w-[80%]">{p.name}</span>
                  {p.you && muted && <span className="bg-black/50 rounded p-1"><MicOff size={12} /></span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* chat panel */}
        {chatOpen && (
          <div className="w-80 border-l border-white/10 flex flex-col shrink-0">
            <div className="px-4 py-3 border-b border-white/10 text-sm font-semibold">Meeting chat</div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {messages.length === 0 ? <p className="text-xs text-white/40 text-center mt-4">No messages yet.</p> : messages.map((m) => (
                <div key={m.id} className={`text-sm ${m.senderId === me.id ? "text-right" : ""}`}>
                  <div className="text-[10px] text-white/40">{m.senderName}</div>
                  <div className={`inline-block rounded-lg px-2.5 py-1.5 mt-0.5 ${m.senderId === me.id ? "bg-navy" : "bg-slate-700"}`}>{m.body}</div>
                </div>
              ))}
              <div ref={endRef} />
            </div>
            <div className="p-3 border-t border-white/10 flex gap-2">
              <input className="flex-1 rounded-lg bg-slate-800 border border-white/10 px-3 py-2 text-sm outline-none focus:border-navy" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Message…" />
              <button className="btn bg-navy text-white btn-icon" onClick={send}><Send size={15} /></button>
            </div>
          </div>
        )}
      </div>

      {/* control bar */}
      <div className="h-20 border-t border-white/10 flex items-center justify-center gap-3 shrink-0">
        <Ctl on={!muted} onClick={() => setMuted((v) => !v)} icon={muted ? MicOff : Mic} label={muted ? "Unmute" : "Mute"} danger={muted} />
        <Ctl on={!camOff} onClick={() => setCamOff((v) => !v)} icon={camOff ? VideoOff : Video} label={camOff ? "Start video" : "Stop video"} danger={camOff} />
        <Ctl on={sharing} onClick={() => setSharing((v) => !v)} icon={MonitorUp} label={sharing ? "Stop share" : "Share"} active={sharing} />
        <Ctl on={recording} onClick={() => setRecording((v) => !v)} icon={Circle} label={recording ? "Stop rec" : "Record"} active={recording} />
        <Ctl on={chatOpen} onClick={() => setChatOpen((v) => !v)} icon={MessageSquare} label="Chat" active={chatOpen} />
        <button onClick={leave} className="ml-4 btn bg-red-600 hover:bg-red-700 text-white px-5 py-2.5"><PhoneOff size={18} /> Leave</button>
      </div>
    </div>
  );
}

function Ctl({ on, onClick, icon: Icon, label, danger, active }) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-1 group">
      <span className={`h-11 w-11 rounded-full grid place-items-center transition ${danger ? "bg-red-600 text-white" : active ? "bg-navy text-white" : "bg-white/10 text-white hover:bg-white/20"}`}>
        <Icon size={18} className={active && label === "Record" ? "fill-current" : ""} />
      </span>
      <span className="text-[10px] text-white/60">{label}</span>
    </button>
  );
}
