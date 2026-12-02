import { useState } from "react";
import AdminLayout from "../components/admin/AdminLayout";
import JourneyModule from "../components/admin/JourneyModule";
import MessagesModule from "../components/admin/MessagesModule";
import OverviewModule from "../components/admin/OverviewModule";
import ProfileModule from "../components/admin/ProfileModule";
import ProjectsModule from "../components/admin/ProjectsModule";
import ResumeModule from "../components/admin/ResumeModule";
import SettingsModule from "../components/admin/SettingsModule";
import SkillsModule from "../components/admin/SkillsModule";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <AdminLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === "overview" && (
        <OverviewModule onNavigateTab={setActiveTab} />
      )}
      {activeTab === "projects" && <ProjectsModule />}
      {activeTab === "skills" && <SkillsModule />}
      {activeTab === "journey" && <JourneyModule />}
      {activeTab === "profile" && <ProfileModule />}
      {activeTab === "resume" && <ResumeModule />}
      {activeTab === "messages" && <MessagesModule />}
      {activeTab === "settings" && <SettingsModule />}
    </AdminLayout>
  );
}
