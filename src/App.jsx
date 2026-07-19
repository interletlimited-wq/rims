import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import AppShell from "./layout/AppShell";

import LandingPage from "./features/public/LandingPage";
import PublicLayout from "./features/public/PublicLayout";
import Login from "./features/public/Login";
import Register from "./features/public/Register";

import GovernmentDashboard from "./features/government/GovernmentDashboard";
import UniversityOnboarding from "./features/government/UniversityOnboarding";
import HubRegistration from "./features/government/HubRegistration";
import HubOversight from "./features/government/HubOversight";
import InnovatorApprovals from "./features/government/InnovatorApprovals";
import CollaborationStandards from "./features/government/CollaborationStandards";
import UniversityDashboard from "./features/university/UniversityDashboard";
import AcademicStructure from "./features/university/AcademicStructure";
import StaffCommittees from "./features/university/StaffCommittees";
import Students from "./features/university/Students";
import UserManagement from "./features/government/UserManagement";
import SystemSettings from "./features/government/SystemSettings";
import TvetDashboard from "./features/tvet/TvetDashboard";
import TvetPrograms from "./features/tvet/TvetPrograms";
import Trainees from "./features/tvet/Trainees";
import ResearchInnovations from "./features/research/ResearchInnovations";
import AcademicResearch from "./features/university/AcademicResearch";
import Events from "./features/events/Events";
import Exhibitions from "./features/exhibitions/Exhibitions";
import { InnovatorOverview, InnovatorProjects, InnovatorOpportunities } from "./features/innovator/InnovatorWorkspace";
import ApplicationWizard from "./features/innovator/ApplicationWizard";
import Chat from "./features/innovator/Chat";
import Forum from "./features/innovator/Forum";
import Profile from "./features/innovator/Profile";
import Connect from "./features/innovator/Connect";
import Meetings from "./features/innovator/Meetings";
import MeetingRoom from "./features/innovator/MeetingRoom";
import ProjectDetail from "./features/innovator/ProjectDetail";
import CareerGuidanceHome from "./features/careerguidance/CareerGuidanceHome";
import GuideArticle from "./features/careerguidance/GuideArticle";
import { HubOverview, HubMembers, HubMentorship, HubActivities, HubResources, HubProgrammes } from "./features/hub/HubConsole";
import ReceiverConsole from "./features/hub/ReceiverConsole";
import CommitteeConsole from "./features/hub/CommitteeConsole";
import ManagerDecision from "./features/hub/ManagerDecision";

import { useStore } from "./store/store";

function RequireAuth({ children }) {
  const { state } = useStore();
  const loc = useLocation();
  if (!state.session?.accountId) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  return children;
}
function Shell({ children }) {
  return <RequireAuth><AppShell>{children}</AppShell></RequireAuth>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicLayout heroTransparent><LandingPage /></PublicLayout>} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/career-guidance" element={<PublicLayout heroTransparent><CareerGuidanceHome /></PublicLayout>} />
      <Route path="/career-guidance/guides/:slug" element={<PublicLayout heroTransparent><GuideArticle /></PublicLayout>} />

      <Route path="/government" element={<Shell><GovernmentDashboard /></Shell>} />
      <Route path="/government/hubs" element={<Shell><HubRegistration /></Shell>} />
      <Route path="/government/hubs/:hubId" element={<Shell><HubOversight /></Shell>} />
      <Route path="/government/onboarding" element={<Shell><UniversityOnboarding /></Shell>} />
      <Route path="/government/approvals" element={<Shell><InnovatorApprovals /></Shell>} />
      <Route path="/government/standards" element={<Shell><CollaborationStandards /></Shell>} />
      <Route path="/government/research" element={<Navigate to="/government/research/projects" replace />} />
      <Route path="/government/research/projects" element={<Shell><ResearchInnovations view="projects" /></Shell>} />
      <Route path="/government/research/groups" element={<Shell><ResearchInnovations view="groups" /></Shell>} />
      <Route path="/government/research/competitions" element={<Shell><ResearchInnovations view="competitions" /></Shell>} />
      <Route path="/government/research/awards" element={<Shell><ResearchInnovations view="awards" /></Shell>} />
      <Route path="/government/users" element={<Shell><UserManagement /></Shell>} />
      <Route path="/government/settings" element={<Shell><SystemSettings /></Shell>} />

      <Route path="/university" element={<Shell><UniversityDashboard /></Shell>} />
      <Route path="/university/structure" element={<Shell><AcademicStructure /></Shell>} />
      <Route path="/university/staff" element={<Shell><StaffCommittees /></Shell>} />
      <Route path="/university/students" element={<Shell><Students /></Shell>} />
      <Route path="/university/research" element={<Navigate to="/university/research/projects" replace />} />
      <Route path="/university/research/projects" element={<Shell><ResearchInnovations view="projects" /></Shell>} />
      <Route path="/university/research/groups" element={<Shell><ResearchInnovations view="groups" /></Shell>} />
      <Route path="/university/research/academic" element={<Shell><AcademicResearch /></Shell>} />
      <Route path="/university/research/competitions" element={<Shell><ResearchInnovations view="competitions" /></Shell>} />
      <Route path="/university/research/awards" element={<Shell><ResearchInnovations view="awards" /></Shell>} />

      <Route path="/tvet" element={<Shell><TvetDashboard /></Shell>} />
      <Route path="/tvet/programmes" element={<Shell><TvetPrograms /></Shell>} />
      <Route path="/tvet/trainees" element={<Shell><Trainees /></Shell>} />
      <Route path="/tvet/research" element={<Navigate to="/tvet/research/projects" replace />} />
      <Route path="/tvet/research/projects" element={<Shell><ResearchInnovations view="projects" /></Shell>} />
      <Route path="/tvet/research/groups" element={<Shell><ResearchInnovations view="groups" /></Shell>} />
      <Route path="/tvet/research/competitions" element={<Shell><ResearchInnovations view="competitions" /></Shell>} />
      <Route path="/tvet/research/awards" element={<Shell><ResearchInnovations view="awards" /></Shell>} />

      <Route path="/innovator" element={<Shell><InnovatorOverview /></Shell>} />
      <Route path="/innovator/apply" element={<Shell><ApplicationWizard /></Shell>} />
      <Route path="/innovator/projects" element={<Shell><InnovatorProjects /></Shell>} />
      <Route path="/innovator/projects/:projectId" element={<Shell><ProjectDetail /></Shell>} />
      <Route path="/innovator/opportunities" element={<Shell><InnovatorOpportunities /></Shell>} />
      <Route path="/innovator/events" element={<Shell><Events /></Shell>} />
      <Route path="/innovator/exhibitions" element={<Shell><Exhibitions /></Shell>} />
      <Route path="/innovator/messages" element={<Shell><Chat /></Shell>} />
      <Route path="/innovator/forum" element={<Shell><Forum /></Shell>} />
      <Route path="/innovator/profile" element={<Shell><Profile /></Shell>} />
      <Route path="/innovator/connect" element={<Shell><Connect /></Shell>} />
      <Route path="/innovator/meetings" element={<Shell><Meetings /></Shell>} />
      <Route path="/innovator/meetings/:meetingId/room" element={<RequireAuth><MeetingRoom /></RequireAuth>} />
      

      <Route path="/hub" element={<Shell><HubOverview /></Shell>} />
      <Route path="/hub/members" element={<Shell><HubMembers /></Shell>} />
      <Route path="/hub/mentorship" element={<Shell><HubMentorship /></Shell>} />
      <Route path="/hub/activities" element={<Shell><HubActivities /></Shell>} />
      <Route path="/hub/events" element={<Shell><Events /></Shell>} />
      <Route path="/hub/exhibitions" element={<Shell><Exhibitions /></Shell>} />
      <Route path="/hub/resources" element={<Shell><HubResources /></Shell>} />
      <Route path="/hub/programmes" element={<Shell><HubProgrammes /></Shell>} />
      <Route path="/hub/approvals" element={<Shell><ManagerDecision /></Shell>} />
      <Route path="/receiver" element={<Shell><ReceiverConsole /></Shell>} />
      <Route path="/committee" element={<Shell><CommitteeConsole /></Shell>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
