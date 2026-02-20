"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Home,
  FolderKanban,
  Clock,
  Users,
  CheckCircle2,
  CreditCard,
  Gift,
  Settings,
  Search,
  Bell,
  ChevronDown,
  Menu,
  Flame,
  Timer,
  IndianRupee,
  Send,
  Plus,
  FileText,
  Sparkles,
  ChevronRight,
  Check,
  Calendar,
  Verified,
  AlertTriangle,
  Zap,
  LogOut,
  User,
  Moon,
} from "lucide-react";

// Types
type NavItem = {
  id: string;
  label: string;
  icon: React.ElementType;
};

type Task = {
  id: string;
  title: string;
  context: string;
  severity: "high" | "medium" | "low";
  icon: React.ElementType;
  buttonText: string;
  actionType: "deliverable" | "approval" | "invoice" | "update";
};

type Project = {
  id: string;
  clientName: string;
  projectName: string;
  progress: number;
  nextMilestone: string;
  dueDate: string;
  status: "on-track" | "at-risk" | "delayed";
  verified: boolean;
};

// Mock Data
const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "timeline", label: "Timeline", icon: Clock },
  { id: "updates", label: "Client Updates", icon: Users },
  { id: "approvals", label: "Approvals", icon: CheckCircle2 },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "wrapped", label: "Wrapped Card", icon: Gift },
  { id: "settings", label: "Settings", icon: Settings },
];

const MOCK_TASKS: Task[] = [
  {
    id: "1",
    title: "Deliverable due tomorrow",
    context: "Landing page v1 due in 18h",
    severity: "high",
    icon: Flame,
    buttonText: "Open Deliverable",
    actionType: "deliverable",
  },
  {
    id: "2",
    title: "Client approval pending",
    context: "2 milestones awaiting response",
    severity: "medium",
    icon: Timer,
    buttonText: "Review Approvals",
    actionType: "approval",
  },
  {
    id: "3",
    title: "Invoice unpaid",
    context: "₹18,000 pending · 5 days overdue",
    severity: "high",
    icon: IndianRupee,
    buttonText: "Send Reminder",
    actionType: "invoice",
  },
  {
    id: "4",
    title: "Update scheduled today",
    context: "Auto update at 6:00 PM",
    severity: "low",
    icon: Send,
    buttonText: "Preview Update",
    actionType: "update",
  },
];

const MOCK_PROJECTS: Project[] = [
  {
    id: "1",
    clientName: "ABC Pvt Ltd",
    projectName: "Website Revamp",
    progress: 62,
    nextMilestone: "Homepage QA",
    dueDate: "Tomorrow",
    status: "on-track",
    verified: true,
  },
  {
    id: "2",
    clientName: "Zenith Studio",
    projectName: "Branding Kit",
    progress: 35,
    nextMilestone: "Logo Iteration",
    dueDate: "3 days",
    status: "at-risk",
    verified: true,
  },
  {
    id: "3",
    clientName: "TechFlow Inc",
    projectName: "Mobile App UI",
    progress: 78,
    nextMilestone: "User Testing",
    dueDate: "5 days",
    status: "on-track",
    verified: false,
  },
  {
    id: "4",
    clientName: "GreenLeaf Co",
    projectName: "E-commerce Platform",
    progress: 45,
    nextMilestone: "Payment Integration",
    dueDate: "1 week",
    status: "delayed",
    verified: true,
  },
  {
    id: "5",
    clientName: "Nexus Digital",
    projectName: "Dashboard Design",
    progress: 90,
    nextMilestone: "Final Review",
    dueDate: "2 days",
    status: "on-track",
    verified: true,
  },
];

// Nav icons map for placeholder pages - defined outside component to avoid creating during render
const NAV_ICON_MAP: Record<string, React.ReactNode> = {
  home: <Home className="h-8 w-8 text-blue-400" />,
  projects: <FolderKanban className="h-8 w-8 text-blue-400" />,
  timeline: <Clock className="h-8 w-8 text-blue-400" />,
  updates: <Users className="h-8 w-8 text-blue-400" />,
  approvals: <CheckCircle2 className="h-8 w-8 text-blue-400" />,
  payments: <CreditCard className="h-8 w-8 text-blue-400" />,
  wrapped: <Gift className="h-8 w-8 text-blue-400" />,
  settings: <Settings className="h-8 w-8 text-blue-400" />,
};

// Utility function for gradient progress bar
const GradientProgress = ({ value, className }: { value: number; className?: string }) => (
  <div className={cn("relative h-2 w-full overflow-hidden rounded-full bg-white/10", className)}>
    <div
      className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
      style={{
        width: `${value}%`,
        background: "linear-gradient(90deg, #3B82F6 0%, #06B6D4 100%)",
      }}
    />
  </div>
);

// Navigation Content Component (extracted outside)
const NavContent = ({
  activeNav,
  setActiveNav,
  collapsed,
  setCollapsed,
}: {
  activeNav: string;
  setActiveNav: (id: string) => void;
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}) => (
  <div className="flex h-full flex-col">
    {/* Logo */}
    <div className={cn("flex items-center gap-3 px-4 py-6", collapsed && "justify-center px-2")}>
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 shadow-lg shadow-blue-500/25">
        <Zap className="h-5 w-5 text-white" />
      </div>
      {!collapsed && (
        <span className="text-lg font-bold text-white">FreelanceOS</span>
      )}
    </div>

    <Separator className="mx-4 bg-white/5" />

    {/* Navigation Items */}
    <nav className="flex-1 space-y-1 px-3 py-4">
      {NAV_ITEMS.map((item) => {
        const isActive = activeNav === item.id;
        const Icon = item.icon;
        return (
          <Tooltip key={item.id} delayDuration={0}>
            <TooltipTrigger asChild>
              <button
                onClick={() => setActiveNav(item.id)}
                className={cn(
                  "group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "text-white"
                    : "text-slate-400 hover:text-white hover:bg-white/5",
                  collapsed && "justify-center px-2"
                )}
              >
                {isActive && (
                  <div className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-gradient-to-b from-blue-500 to-cyan-400 shadow-lg shadow-blue-500/50" />
                )}
                <Icon
                  className={cn(
                    "h-5 w-5 shrink-0 transition-colors",
                    isActive ? "text-blue-400" : "text-slate-500 group-hover:text-slate-300"
                  )}
                />
                {!collapsed && (
                  <span className={cn(isActive && "text-white")}>{item.label}</span>
                )}
                {isActive && !collapsed && (
                  <div className="ml-auto h-2 w-2 rounded-full bg-blue-400 shadow-lg shadow-blue-400/50" />
                )}
              </button>
            </TooltipTrigger>
            {collapsed && (
              <TooltipContent side="right" className="bg-slate-800 border-white/10">
                {item.label}
              </TooltipContent>
            )}
          </Tooltip>
        );
      })}
    </nav>

    {/* Upgrade Card */}
    <div className={cn("px-3 pb-4", collapsed && "px-2")}>
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 p-4 transition-all duration-300 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/10",
          collapsed && "p-2"
        )}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent" />
        {!collapsed ? (
          <>
            <Badge className="mb-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0 text-xs">
              FREE
            </Badge>
            <p className="text-xs text-slate-400 mb-3">
              Unlock WhatsApp automation & approvals
            </p>
            <Button
              size="sm"
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all"
            >
              Upgrade
            </Button>
          </>
        ) : (
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/25">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
            </TooltipTrigger>
            <TooltipContent side="right" className="bg-slate-800 border-white/10">
              Upgrade to Pro
            </TooltipContent>
          </Tooltip>
        )}
      </div>
    </div>

    {/* Collapse Button */}
    <div className={cn("hidden md:block px-3 pb-3", collapsed && "px-2 text-center")}>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setCollapsed(!collapsed)}
        className={cn(
          "w-full text-slate-500 hover:text-white hover:bg-white/5",
          collapsed && "px-2"
        )}
      >
        <ChevronRight
          className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")}
        />
      </Button>
    </div>
  </div>
);

// Sidebar Navigation Component
const SidebarNav = ({
  activeNav,
  setActiveNav,
  collapsed,
  setCollapsed,
}: {
  activeNav: string;
  setActiveNav: (id: string) => void;
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}) => {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 hidden h-screen flex-col border-r border-white/5 bg-[#0B0F19]/95 backdrop-blur-xl transition-all duration-300 md:flex",
          collapsed ? "w-[72px]" : "w-[260px]"
        )}
      >
        <NavContent
          activeNav={activeNav}
          setActiveNav={setActiveNav}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
        />
      </aside>

      {/* Mobile Sheet */}
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="fixed left-4 top-4 z-50 md:hidden bg-white/5 backdrop-blur-sm border border-white/10"
          >
            <Menu className="h-5 w-5 text-white" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[280px] bg-[#0B0F19] border-r border-white/5 p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation Menu</SheetTitle>
          </SheetHeader>
          <NavContent
            activeNav={activeNav}
            setActiveNav={setActiveNav}
            collapsed={false}
            setCollapsed={setCollapsed}
          />
        </SheetContent>
      </Sheet>
    </>
  );
};

// Top Bar Component
const TopBar = ({
  pageTitle,
  setActiveNav,
}: {
  pageTitle: string;
  setActiveNav: (id: string) => void;
}) => {
  const [hasNotifications] = React.useState(true);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/5 bg-[#0B0F19]/80 backdrop-blur-xl px-4 md:px-6 gap-4">
      {/* Left: Page Title */}
      <div className="flex items-center gap-4 min-w-0">
        <div className="hidden md:block">
          <h1 className="text-xl font-semibold text-white truncate">{pageTitle}</h1>
          <p className="text-xs text-slate-500">Daily command center</p>
        </div>
      </div>

      {/* Center: Search */}
      <div className="flex-1 max-w-md hidden sm:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <Input
            placeholder="Search clients, projects, tasks…"
            className="w-full border-white/10 bg-white/5 pl-10 text-sm text-white placeholder:text-slate-500 focus:border-blue-500/50 focus:ring-blue-500/20"
          />
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* New Project Button */}
        <Button className="hidden sm:flex bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all">
          <Plus className="h-4 w-4 mr-1" />
          New Project
        </Button>

        {/* Notifications */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="relative text-slate-400 hover:text-white hover:bg-white/5"
            >
              <Bell className="h-5 w-5" />
              {hasNotifications && (
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-blue-500 animate-pulse-dot shadow-lg shadow-blue-500/50" />
              )}
            </Button>
          </TooltipTrigger>
          <TooltipContent className="bg-slate-800 border-white/10">Notifications</TooltipContent>
        </Tooltip>

        {/* Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center gap-2 text-slate-400 hover:text-white hover:bg-white/5 px-2"
            >
              <Avatar className="h-8 w-8 border-2 border-blue-500/30">
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white text-sm font-medium">
                  YS
                </AvatarFallback>
              </Avatar>
              <span className="hidden md:inline text-sm font-medium text-white">Yogi</span>
              <ChevronDown className="h-4 w-4 hidden md:inline" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 bg-slate-900 border-white/10">
            <div className="flex items-center gap-2 p-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
                  YS
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-white">Yogi Sharma</span>
                <span className="text-xs text-slate-500">yogi@freelanceos.dev</span>
              </div>
            </div>
            <DropdownMenuSeparator className="bg-white/5" />
            <DropdownMenuItem className="text-slate-300 focus:text-white focus:bg-white/5">
              <User className="h-4 w-4 mr-2" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="text-slate-300 focus:text-white focus:bg-white/5" onClick={() => setActiveNav("settings")}>
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem className="text-slate-300 focus:text-white focus:bg-white/5">
              <Moon className="h-4 w-4 mr-2" />
              Dark Mode
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-white/5" />
            <DropdownMenuItem className="text-red-400 focus:text-red-400 focus:bg-red-500/10">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

// Action Card Component
const ActionCard = ({
  task,
  onAction,
}: {
  task: Task;
  onAction: (actionType: string) => void;
}) => {
  const severityStyles = {
    high: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    low: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  };

  const Icon = task.icon;

  return (
    <Card className="group relative overflow-hidden border-white/5 bg-white/[0.02] backdrop-blur-sm hover:border-white/10 hover:bg-white/[0.04] transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/10">
              <Icon className="h-4 w-4 text-blue-400" />
            </div>
            <CardTitle className="text-sm font-medium text-white">{task.title}</CardTitle>
          </div>
          <Badge className={cn("text-xs border", severityStyles[task.severity])}>
            {task.severity === "high" ? "Urgent" : task.severity === "medium" ? "Medium" : "Low"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm text-slate-400 mb-3">{task.context}</p>
        <Button
          size="sm"
          variant="outline"
          onClick={() => onAction(task.actionType)}
          className="w-full border-white/10 bg-white/5 text-white hover:bg-white/10 hover:border-blue-500/30 transition-all"
        >
          {task.buttonText}
          <ChevronRight className="ml-1 h-3 w-3" />
        </Button>
      </CardContent>
    </Card>
  );
};

// Project Card Component
const ProjectCard = ({
  project,
  onOpenTimeline,
}: {
  project: Project;
  onOpenTimeline: () => void;
}) => {
  const statusStyles = {
    "on-track": "bg-green-500/10 text-green-400 border-green-500/20",
    "at-risk": "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    delayed: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  return (
    <Card className="group relative min-w-[300px] max-w-[320px] flex-shrink-0 overflow-hidden border-white/5 bg-white/[0.02] backdrop-blur-sm hover:border-white/10 hover:bg-white/[0.04] transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-white">{project.clientName}</span>
            {project.verified && (
              <Verified className="h-4 w-4 text-blue-400" />
            )}
          </div>
          <Badge className={cn("text-xs border", statusStyles[project.status])}>
            {project.status === "on-track" ? "On Track" : project.status === "at-risk" ? "At Risk" : "Delayed"}
          </Badge>
        </div>
        <CardTitle className="text-base font-semibold text-slate-200">{project.projectName}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Progress</span>
            <span className="text-blue-400 font-medium">{project.progress}%</span>
          </div>
          <GradientProgress value={project.progress} />
        </div>

        {/* Next Milestone */}
        <div className="flex items-center gap-2 text-sm">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-500/10">
            <CheckCircle2 className="h-3 w-3 text-blue-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-slate-300 truncate">{project.nextMilestone}</p>
            <p className="text-xs text-slate-500">{project.dueDate}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button
            size="sm"
            onClick={onOpenTimeline}
            className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0 text-xs shadow-lg shadow-blue-500/25"
          >
            Open Timeline
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="flex-1 border-white/10 bg-white/5 text-white hover:bg-white/10 text-xs"
          >
            Send Update
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

// Ongoing Projects Carousel
const OngoingProjectsCarousel = ({
  projects,
  isLoading,
  onOpenTimeline,
}: {
  projects: Project[];
  isLoading: boolean;
  onOpenTimeline: () => void;
}) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-40 bg-white/5" />
          <Skeleton className="h-4 w-20 bg-white/5" />
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-[240px] w-[300px] flex-shrink-0 bg-white/5 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <Card className="border-dashed border-white/10 bg-white/[0.01]">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/10 mb-4">
            <FolderKanban className="h-6 w-6 text-blue-400" />
          </div>
          <h3 className="text-lg font-medium text-white mb-1">Create your first project</h3>
          <p className="text-sm text-slate-500 mb-4">Start tracking your freelance work</p>
          <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0 shadow-lg shadow-blue-500/25">
            <Plus className="h-4 w-4 mr-1" />
            New Project
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Ongoing Projects</h2>
        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
          View All
          <ChevronRight className="ml-1 h-4 w-4" />
        </Button>
      </div>
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex gap-4 pb-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpenTimeline={onOpenTimeline} />
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="h-2" />
      </ScrollArea>
    </div>
  );
};

// Quick Action Dock
const QuickActionDock = () => {
  const [expanded, setExpanded] = React.useState(false);
  const [activeModal, setActiveModal] = React.useState<string | null>(null);

  const actions = [
    { id: "project", label: "New Project", icon: FolderKanban },
    { id: "update", label: "Send Update", icon: Send },
    { id: "agreement", label: "Create Agreement", icon: FileText },
    { id: "wrapped", label: "Generate Wrapped", icon: Gift },
  ];

  return (
    <>
      <div
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        className={cn(
          "fixed bottom-6 right-6 z-50 flex items-center gap-1 rounded-2xl border border-white/10 bg-slate-900/80 backdrop-blur-xl px-2 py-2 shadow-2xl transition-all duration-300",
          expanded ? "pr-4" : ""
        )}
      >
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Tooltip key={action.id} delayDuration={0}>
              <TooltipTrigger asChild>
                <button
                  onClick={() => setActiveModal(action.id)}
                  className="flex h-10 items-center gap-2 rounded-xl px-2 text-slate-400 transition-all hover:bg-white/5 hover:text-white"
                  aria-label={action.label}
                >
                  <Icon className="h-5 w-5" />
                  <span
                    className={cn(
                      "text-sm font-medium whitespace-nowrap overflow-hidden transition-all duration-300",
                      expanded ? "w-auto opacity-100" : "w-0 opacity-0"
                    )}
                  >
                    {action.label}
                  </span>
                </button>
              </TooltipTrigger>
              {!expanded && (
                <TooltipContent side="top" className="bg-slate-800 border-white/10">
                  {action.label}
                </TooltipContent>
              )}
            </Tooltip>
          );
        })}
      </div>

      {/* Generic Modal for Quick Actions */}
      <Dialog open={!!activeModal} onOpenChange={() => setActiveModal(null)}>
        <DialogContent className="bg-slate-900 border-white/10 text-white">
          <DialogHeader>
            <DialogTitle className="text-white">
              {actions.find((a) => a.id === activeModal)?.label || "Quick Action"}
            </DialogTitle>
            <DialogDescription className="text-slate-400">
              Fill in the details below to continue.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Title</label>
              <Input
                placeholder="Enter a title..."
                className="border-white/10 bg-white/5 text-white placeholder:text-slate-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Description</label>
              <Input
                placeholder="Add a description..."
                className="border-white/10 bg-white/5 text-white placeholder:text-slate-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Tags</label>
              <Input
                placeholder="Add tags..."
                className="border-white/10 bg-white/5 text-white placeholder:text-slate-500"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setActiveModal(null)} className="border-white/10 bg-white/5 text-white hover:bg-white/10">
              Cancel
            </Button>
            <Button
              onClick={() => setActiveModal(null)}
              className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0 shadow-lg shadow-blue-500/25"
            >
              Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

// Resolve Now Modal
const ResolveNowModal = ({
  open,
  onOpenChange,
  tasks,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tasks: Task[];
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-slate-900 border-white/10 text-white max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-white flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-orange-400" />
            Action Items
          </DialogTitle>
          <DialogDescription className="text-slate-400">
            Review and resolve your pending tasks quickly.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3 py-4 max-h-[400px] overflow-y-auto">
          {tasks.map((task) => {
            const Icon = task.icon;
            return (
              <div
                key={task.id}
                className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3 hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/10">
                  <Icon className="h-5 w-5 text-blue-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{task.title}</p>
                  <p className="text-xs text-slate-500 truncate">{task.context}</p>
                </div>
                <Button size="sm" variant="ghost" className="text-slate-400 hover:text-white hover:bg-white/5">
                  <Check className="h-4 w-4" />
                </Button>
              </div>
            );
          })}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} className="border-white/10 bg-white/5 text-white hover:bg-white/10">
            Close
          </Button>
          <Button
            onClick={() => onOpenChange(false)}
            className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0 shadow-lg shadow-blue-500/25"
          >
            Mark All Done
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// Home Dashboard Component
const HomeDashboard = ({
  isLoading,
  tasks,
  projects,
  onTaskAction,
  onOpenTimeline,
}: {
  isLoading: boolean;
  tasks: Task[];
  projects: Project[];
  onTaskAction: (actionType: string) => void;
  onOpenTimeline: () => void;
}) => {
  const [resolveModalOpen, setResolveModalOpen] = React.useState(false);
  const greeting = React.useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  }, []);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  if (isLoading) {
    return (
      <div className="space-y-8">
        {/* Greeting Skeleton */}
        <div className="space-y-2">
          <Skeleton className="h-8 w-64 bg-white/5" />
          <Skeleton className="h-4 w-48 bg-white/5" />
        </div>
        {/* Action Strip Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-[160px] bg-white/5 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white">
              {greeting}, Yogi <span className="inline-block">👋</span>
            </h1>
          </div>
          <p className="text-slate-400">You&apos;re running <span className="text-blue-400 font-medium">2 active projects</span></p>
          <div className="flex items-center gap-2 mt-2">
            <Badge className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-blue-400 border-blue-500/20 gap-1.5">
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
              Focus Today
            </Badge>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="border-white/10 text-slate-400 gap-1.5">
            <Calendar className="h-3 w-3" />
            {today}
          </Badge>
          <Button variant="outline" size="sm" className="border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white">
            View Week
          </Button>
        </div>
      </div>

      {/* Today's Action Strip */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-white">Today&apos;s Actions</h2>
        {tasks.length === 0 ? (
          <Card className="border-dashed border-white/10 bg-white/[0.01]">
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/10 mb-4">
                <CheckCircle2 className="h-6 w-6 text-green-400" />
              </div>
              <h3 className="text-lg font-medium text-white mb-1">You&apos;re clear today! 🎉</h3>
              <p className="text-sm text-slate-500">No pending actions requiring your attention</p>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {tasks.map((task) => (
                <ActionCard key={task.id} task={task} onAction={onTaskAction} />
              ))}
            </div>
            <div className="flex justify-center">
              <Button
                onClick={() => setResolveModalOpen(true)}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all px-8"
              >
                <Zap className="h-4 w-4 mr-2" />
                Resolve Now
              </Button>
            </div>
          </>
        )}
      </div>

      {/* Resolve Now Modal */}
      <ResolveNowModal
        open={resolveModalOpen}
        onOpenChange={setResolveModalOpen}
        tasks={tasks}
      />

      {/* Ongoing Projects Carousel */}
      <OngoingProjectsCarousel
        projects={projects}
        isLoading={isLoading}
        onOpenTimeline={onOpenTimeline}
      />
    </div>
  );
};

// Main Dashboard Shell Component
export function DashboardShell() {
  const [activeNav, setActiveNav] = React.useState("home");
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);
  const [tasks, setTasks] = React.useState<Task[]>([]);
  const [projects, setProjects] = React.useState<Project[]>([]);

  // Simulate data loading
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setTasks(MOCK_TASKS);
      setProjects(MOCK_PROJECTS);
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleTaskAction = (actionType: string) => {
    if (actionType === "approval") {
      setActiveNav("approvals");
    } else if (actionType === "deliverable") {
      setActiveNav("timeline");
    }
  };

  const handleOpenTimeline = () => {
    setActiveNav("timeline");
  };

  const getPageTitle = () => {
    const item = NAV_ITEMS.find((i) => i.id === activeNav);
    return item?.label || "Dashboard";
  };

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-[#0B0F19]">
        {/* Background gradient overlay */}
        <div className="fixed inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 pointer-events-none" />

        {/* Sidebar */}
        <SidebarNav
          activeNav={activeNav}
          setActiveNav={setActiveNav}
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
        />

        {/* Main Content */}
        <main
          className={cn(
            "min-h-screen transition-all duration-300",
            sidebarCollapsed ? "md:pl-[72px]" : "md:pl-[260px]"
          )}
        >
          {/* Top Bar */}
          <TopBar pageTitle={getPageTitle()} setActiveNav={setActiveNav} />

          {/* Page Content */}
          <div className="p-4 md:p-6 lg:p-8">
            {activeNav === "home" && (
              <HomeDashboard
                isLoading={isLoading}
                tasks={tasks}
                projects={projects}
                onTaskAction={handleTaskAction}
                onOpenTimeline={handleOpenTimeline}
              />
            )}
            {activeNav !== "home" && (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/10 mb-6">
                  {NAV_ICON_MAP[activeNav] || <Home className="h-8 w-8 text-blue-400" />}
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">{getPageTitle()}</h2>
                <p className="text-slate-500 mb-6">This section is coming soon</p>
                <Button
                  onClick={() => setActiveNav("home")}
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0 shadow-lg shadow-blue-500/25"
                >
                  <Home className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </div>
            )}
          </div>
        </main>

        {/* Quick Action Dock */}
        <QuickActionDock />
      </div>
    </TooltipProvider>
  );
}

export default DashboardShell;
