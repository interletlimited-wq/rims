import { createContext, useContext, useEffect, useReducer } from "react";
import { seed } from "../data/seed";
import { uid } from "../lib/helpers";

const STORAGE_KEY = "rims_demo_state_v4";

const loadInitial = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    // ignore
  }
  return { ...structuredClone(seed), role: "government", session: null };
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_ROLE":
      return { ...state, role: action.role };

    case "UPDATE_SETTINGS": {
      // Merge a patch into one section of the settings object (System Settings module).
      const settings = state.settings || {};
      return { ...state, settings: { ...settings, [action.section]: { ...(settings[action.section] || {}), ...action.patch } } };
    }

    case "RESET":
      return { ...structuredClone(seed), role: state.role, session: null };

    case "LOGIN": {
      // match by email + password against accounts
      const acct = state.accounts.find(
        (a) => a.email.toLowerCase() === action.email.toLowerCase() && a.password === action.password
      );
      if (!acct) return { ...state, session: { error: "Invalid email or password." } };
      return { ...state, session: { accountId: acct.id, role: acct.role }, role: acct.role };
    }

    case "SIGNUP_INNOVATOR": {
      // create account + bare innovator record (no application yet)
      const exists = state.accounts.some((a) => a.email.toLowerCase() === action.email.toLowerCase());
      if (exists) return { ...state, session: { error: "An account with this email already exists." } };
      const innovatorId = uid("inv");
      const acctId = uid("acct");
      const innovator = {
        id: innovatorId, type: action.innovatorType, name: action.name,
        hubId: null, status: "draft", applicationStatus: "not_submitted",
        workspaceId: null, profile: {}, application: null,
      };
      const account = { id: acctId, role: "innovator", name: action.name, email: action.email, password: action.password, innovatorId };
      return {
        ...state,
        innovators: [...state.innovators, innovator],
        accounts: [...state.accounts, account],
        session: { accountId: acctId, role: "innovator" },
        role: "innovator",
      };
    }

    case "SUBMIT_APPLICATION": {
      // attach the rich application, set pending, link to chosen hub
      return {
        ...state,
        innovators: state.innovators.map((i) =>
          i.id === action.innovatorId
            ? { ...i, name: action.name || i.name, type: action.innovatorType || i.type,
                hubId: action.hubId, status: "pending", applicationStatus: "submitted", workflowStage: "receiver",
                profile: action.profile || i.profile, application: action.application }
            : i
        ),
      };
    }

    case "APPLY_TO": {
      return {
        ...state,
        [action.collection]: state[action.collection].map((x) => {
          if (x.id !== action.id) return x;
          const arr = x[action.field] || [];
          if (arr.includes(action.value)) return x;
          return { ...x, [action.field]: [...arr, action.value] };
        }),
      };
    }

    case "WITHDRAW_FROM": {
      return {
        ...state,
        [action.collection]: state[action.collection].map((x) =>
          x.id === action.id ? { ...x, [action.field]: (x[action.field] || []).filter((v) => v !== action.value) } : x
        ),
      };
    }

    case "FORWARD_TO_COMMITTEE": {
      return { ...state, innovators: state.innovators.map((i) =>
        i.id === action.innovatorId
          ? { ...i, workflowStage: "committee_review", review: { ...(i.review || {}), receivedBy: action.actor, receivedAt: new Date().toISOString(), votes: (i.review?.votes || []) } }
          : i) };
    }

    case "COMMITTEE_VOTE": {
      // member casts recommend/not_recommend + mandatory comment
      return { ...state, innovators: state.innovators.map((i) => {
        if (i.id !== action.innovatorId) return i;
        const votes = (i.review?.votes || []).filter((v) => v.by !== action.actor);
        votes.push({ by: action.actor, decision: action.decision, comment: action.comment, at: new Date().toISOString() });
        // advance to chair consolidation only when the whole committee (action.totalVoters) has voted
        const total = action.totalVoters || 5;
        const stage = votes.length >= total ? "chair_review" : "committee_review";
        return { ...i, workflowStage: stage, review: { ...(i.review || {}), votes } };
      }) };
    }

    case "ATTACH_MINUTES": {
      // secretary records/attaches mandatory minutes (text + mock filename)
      return { ...state, innovators: state.innovators.map((i) =>
        i.id === action.innovatorId
          ? { ...i, review: { ...(i.review || {}), minutes: action.minutes, minutesFile: action.minutesFile || "committee-minutes.pdf", minutesBy: action.actor, minutesAt: new Date().toISOString() } }
          : i) };
    }

    case "CHAIR_DECISION": {
      // chair consolidates: forward_to_manager OR reject_to_applicant (amend & resubmit)
      return { ...state, innovators: state.innovators.map((i) => {
        if (i.id !== action.innovatorId) return i;
        if (action.decision === "reject_to_applicant") {
          return { ...i, status: "amend", applicationStatus: "amend", workflowStage: "amend",
            review: { ...(i.review || {}), chairDecision: "reject_to_applicant", chairNote: action.comment, chairBy: action.actor, chairAt: new Date().toISOString() } };
        }
        return { ...i, workflowStage: "manager_decision",
          review: { ...(i.review || {}), chairDecision: "forward", chairNote: action.comment, chairBy: action.actor, chairAt: new Date().toISOString() } };
      }) };
    }

    case "MANAGER_DECISION": {
      // final: approve OR reject (loops back to committee)
      return { ...state, innovators: state.innovators.map((i) => {
        if (i.id !== action.innovatorId) return i;
        if (action.decision === "reject") {
          return { ...i, workflowStage: "committee_review", status: "pending",
            review: { ...(i.review || {}), votes: [], managerDecision: "reject", managerNote: action.comment, managerBy: action.actor, managerAt: new Date().toISOString() } };
        }
        return { ...i, status: "approved", workflowStage: "approved", workspaceId: i.workspaceId || uid("ws"),
          review: { ...(i.review || {}), managerDecision: "approve", managerNote: action.comment, managerBy: action.actor, managerAt: new Date().toISOString() } };
      }) };
    }

    case "RESUBMIT_APPLICATION": {
      // applicant amends & resubmits -> back to receiver
      return { ...state, innovators: state.innovators.map((i) =>
        i.id === action.innovatorId
          ? { ...i, status: "pending", applicationStatus: "submitted", workflowStage: "receiver",
              application: action.application || i.application,
              review: { ...(i.review || {}), votes: [], resubmittedAt: new Date().toISOString() } }
          : i) };
    }

    case "SEND_MESSAGE": {
      const msg = { id: uid("msg"), threadId: action.threadId, senderId: action.senderId, senderName: action.senderName, body: action.body, ts: new Date().toISOString() };
      return { ...state, messages: [...(state.messages || []), msg] };
    }

    case "START_THREAD": {
      // private thread between two innovators (id is deterministic so it's reused)
      if ((state.threads || []).some((t) => t.id === action.thread.id)) return state;
      return { ...state, threads: [...(state.threads || []), action.thread] };
    }

    case "CREATE_FORUM_THREAD": {
      const t = { id: uid("ft"), hubId: action.hubId, title: action.title, body: action.body, authorId: action.authorId, authorName: action.authorName, ts: new Date().toISOString() };
      return { ...state, forumThreads: [...(state.forumThreads || []), t] };
    }

    case "ADD_FORUM_REPLY": {
      const r = { id: uid("fr"), threadId: action.threadId, authorId: action.authorId, authorName: action.authorName, body: action.body, ts: new Date().toISOString() };
      return { ...state, forumReplies: [...(state.forumReplies || []), r] };
    }

    case "UPDATE_PROFILE": {
      return { ...state, innovators: state.innovators.map((i) =>
        i.id === action.innovatorId ? { ...i, name: action.name ?? i.name, profile: { ...(i.profile || {}), ...action.profile } } : i) };
    }

    case "ADD_TEAM_MEMBER": {
      return { ...state, innovators: state.innovators.map((i) => {
        if (i.id !== action.innovatorId) return i;
        const team = i.team && Array.isArray(i.team) && typeof i.team[0] === "object" ? i.team : [];
        return { ...i, team: [...team, { id: uid("tm"), name: action.name, email: action.email, role: action.role }] };
      }) };
    }

    case "UPDATE_TEAM_ROLE": {
      return { ...state, innovators: state.innovators.map((i) =>
        i.id === action.innovatorId ? { ...i, team: (i.team || []).map((m) => m.id === action.memberId ? { ...m, role: action.role } : m) } : i) };
    }

    case "REMOVE_TEAM_MEMBER": {
      return { ...state, innovators: state.innovators.map((i) =>
        i.id === action.innovatorId ? { ...i, team: (i.team || []).filter((m) => m.id !== action.memberId) } : i) };
    }

    case "SEND_CONNECTION_REQUEST": {
      const exists = (state.connections || []).some((c) =>
        (c.from === action.from && c.to === action.to) || (c.from === action.to && c.to === action.from));
      if (exists) return state;
      return { ...state, connections: [...(state.connections || []), { id: uid("conn"), from: action.from, to: action.to, status: "pending", ts: new Date().toISOString() }] };
    }

    case "RESPOND_CONNECTION": {
      return { ...state, connections: (state.connections || []).map((c) =>
        c.id === action.connectionId ? { ...c, status: action.accept ? "accepted" : "declined" } : c) };
    }

    case "SHOWCASE_ADD_ENTRY": {
      // structured entries: projectsDone / impact  (field = key, entry = {title, description})
      return { ...state, innovators: state.innovators.map((i) => {
        if (i.id !== action.innovatorId) return i;
        const sc = i.showcase || {};
        const list = sc[action.field] || [];
        return { ...i, showcase: { ...sc, [action.field]: [...list, { id: uid("sc"), ...action.entry }] } };
      }) };
    }

    case "SHOWCASE_REMOVE_ENTRY": {
      return { ...state, innovators: state.innovators.map((i) => {
        if (i.id !== action.innovatorId) return i;
        const sc = i.showcase || {};
        return { ...i, showcase: { ...sc, [action.field]: (sc[action.field] || []).filter((e) => e.id !== action.entryId) } };
      }) };
    }

    case "SHOWCASE_SET_TAGS": {
      // tag lists: industries / technologies / researchAreas / clients
      return { ...state, innovators: state.innovators.map((i) =>
        i.id === action.innovatorId ? { ...i, showcase: { ...(i.showcase || {}), [action.field]: action.tags } } : i) };
    }

    case "ADD_DOCUMENT": {
      const doc = { id: uid("doc"), projectId: action.projectId, name: action.name, type: action.fileType, size: action.size, encrypted: false, passphrase: null, uploadedAt: new Date().toISOString() };
      return { ...state, documents: [...(state.documents || []), doc] };
    }
    case "REMOVE_DOCUMENT": {
      return { ...state, documents: (state.documents || []).filter((d) => d.id !== action.docId) };
    }
    case "ENCRYPT_DOCUMENT": {
      // lock with a mock passphrase
      return { ...state, documents: (state.documents || []).map((d) =>
        d.id === action.docId ? { ...d, encrypted: true, passphrase: action.passphrase } : d) };
    }
    case "DECRYPT_DOCUMENT": {
      // unlock only if passphrase matches
      return { ...state, documents: (state.documents || []).map((d) =>
        d.id === action.docId && d.passphrase === action.passphrase ? { ...d, encrypted: false, passphrase: null } : d) };
    }

    case "CREATE_MEETING": {
      const m = { id: uid("mtg"), hostId: action.hostId, title: action.title, when: action.when, agenda: action.agenda || "",
        attendees: action.attendees || [], externals: action.externals || [], instant: !!action.instant, createdAt: new Date().toISOString() };
      return { ...state, meetings: [...(state.meetings || []), m] };
    }
    case "CANCEL_MEETING": {
      return { ...state, meetings: (state.meetings || []).filter((m) => m.id !== action.meetingId) };
    }

    case "LOGOUT":
      return { ...state, session: null };

    case "REGISTER": {
      // create an account (+ optional linked entity already added separately)
      const exists = state.accounts.some((a) => a.email.toLowerCase() === action.account.email.toLowerCase());
      if (exists) return { ...state, session: { error: "An account with this email already exists." } };
      const account = { id: uid("acct"), ...action.account };
      return {
        ...state,
        accounts: [...state.accounts, account],
        session: { accountId: account.id, role: account.role },
        role: account.role,
      };
    }

    // Generic add to a collection
    case "ADD": {
      const item = action.id ? action.item : { id: uid(action.prefix || "id"), ...action.item };
      return { ...state, [action.collection]: [...state[action.collection], item] };
    }

    // Generic update by id
    case "UPDATE": {
      return {
        ...state,
        [action.collection]: state[action.collection].map((x) =>
          x.id === action.id ? { ...x, ...action.patch } : x
        ),
      };
    }

    // Generic remove by id
    case "REMOVE": {
      return {
        ...state,
        [action.collection]: state[action.collection].filter((x) => x.id !== action.id),
      };
    }

    default:
      return state;
  }
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitial);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore quota errors in demo
    }
  }, [state]);

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}

// Convenience selectors
export const selectors = {
  hubById: (s, id) => s.hubs.find((h) => h.id === id),
  uniById: (s, id) => s.universities.find((u) => u.id === id),
  nodesFor: (s, uniId) => s.academicNodes.filter((n) => n.universityId === uniId),
  childrenOf: (s, parentId) => s.academicNodes.filter((n) => n.parentId === parentId),
  staffById: (s, id) => s.staff.find((x) => x.id === id),
  innovatorsByHub: (s, hubId) => s.innovators.filter((i) => i.hubId === hubId),
  accountById: (s, id) => s.accounts.find((a) => a.id === id),
  currentAccount: (s) => (s.session?.accountId ? s.accounts.find((a) => a.id === s.session.accountId) : null),
};
