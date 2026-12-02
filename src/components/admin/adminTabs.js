import {
  Cpu,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Mail,
  Route,
  Settings,
  UserCircle,
} from "lucide-react";

export const ADMIN_TABS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, ready: true },
  { id: "projects", label: "Projects", icon: FolderKanban, ready: true },
  { id: "skills", label: "Skills", icon: Cpu, ready: true },
  { id: "journey", label: "Journey", icon: Route, ready: true },
  { id: "profile", label: "Profile & Hero", icon: UserCircle, ready: true },
  { id: "resume", label: "Resume / CV", icon: FileText, ready: true },
  { id: "messages", label: "Messages", icon: Mail, ready: true },
  { id: "settings", label: "Site Settings", icon: Settings, ready: true },
];
