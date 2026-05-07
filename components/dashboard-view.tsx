"use client"

import { TopBar } from "./top-bar"
import { DashboardStats } from "./dashboard-stats"
import { TaskList } from "./task-list"
import { ActivityFeed } from "./activity-feed"
import { CycleProgress } from "./cycle-progress"
import { TeamPanel } from "./team-panel"
import { ChatPanel } from "./chat-panel"

interface DashboardViewProps {
  activeSection: string
}

export function DashboardView({ activeSection }: DashboardViewProps) {
  const sectionTitles: Record<string, { title: string; subtitle: string }> = {
    dashboard: { title: "Dashboard", subtitle: "Overview of all projects" },
    issues: { title: "My Issues", subtitle: "12 open, 34 completed" },
    projects: { title: "Projects", subtitle: "3 active projects" },
    team: { title: "Team", subtitle: "4 members online" },
    messages: { title: "Messages", subtitle: "#general channel" },
    cycles: { title: "Cycles", subtitle: "Sprint 7 in progress" },
  }

  const current = sectionTitles[activeSection] || sectionTitles.dashboard

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <TopBar title={current.title} subtitle={current.subtitle} />

      <main className="flex-1 p-6 space-y-6 overflow-y-auto">
        {(activeSection === "dashboard" || activeSection === "projects" || activeSection === "cycles") && (
          <>
            <DashboardStats />
            <div className="grid lg:grid-cols-[1fr_320px] gap-4">
              <TaskList />
              <div className="space-y-4">
                <CycleProgress />
                <ActivityFeed />
              </div>
            </div>
          </>
        )}

        {activeSection === "issues" && <TaskList />}

        {activeSection === "team" && (
          <div className="grid lg:grid-cols-2 gap-4">
            <TeamPanel />
            <ActivityFeed />
          </div>
        )}

        {activeSection === "messages" && (
          <div className="grid lg:grid-cols-[1fr_300px] gap-4">
            <ChatPanel />
            <TeamPanel />
          </div>
        )}
      </main>
    </div>
  )
}
