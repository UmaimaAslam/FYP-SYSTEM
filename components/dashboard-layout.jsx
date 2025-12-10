"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/lib/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  FileText,
  Users,
  MessageSquare,
  Bell,
  LogOut,
  Menu,
  X,
  GraduationCap,
  BarChart3,
  Settings,
} from "lucide-react"

const roleNavItems = {
  Student: [
    { href: "/dashboard/student", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/student/projects", label: "My Projects", icon: FileText },
    { href: "/dashboard/student/submit", label: "Submit Proposal", icon: GraduationCap },
    { href: "/dashboard/student/feedback", label: "Feedback", icon: MessageSquare },
  ],
  Supervisor: [
    { href: "/dashboard/supervisor", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/supervisor/projects", label: "Projects", icon: FileText },
    { href: "/dashboard/supervisor/students", label: "Students", icon: Users },
    { href: "/dashboard/supervisor/review", label: "Review", icon: MessageSquare },
  ],
  Admin: [
    { href: "/dashboard/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/admin/users", label: "Manage Users", icon: Users },
    { href: "/dashboard/admin/register", label: "Register User", icon: GraduationCap },
    { href: "/dashboard/admin/projects", label: "All Projects", icon: FileText },
    { href: "/dashboard/admin/reports", label: "Reports", icon: BarChart3 },
    { href: "/dashboard/admin/settings", label: "Settings", icon: Settings },
  ],
  Client: [
    { href: "/dashboard/client", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/client/projects", label: "Projects", icon: FileText },
    { href: "/dashboard/client/reports", label: "Reports", icon: BarChart3 },
  ],
  Coordinator: [
    { href: "/dashboard/coordinator", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/coordinator/projects", label: "All Projects", icon: FileText },
    { href: "/dashboard/coordinator/users", label: "Manage Users", icon: Users },
    { href: "/dashboard/coordinator/register", label: "Register User", icon: GraduationCap },
    { href: "/dashboard/coordinator/approvals", label: "Pending Approvals", icon: MessageSquare },
    { href: "/dashboard/coordinator/schedule", label: "Schedule", icon: Bell },
    { href: "/dashboard/coordinator/reports", label: "Reports", icon: BarChart3 },
    { href: "/dashboard/coordinator/settings", label: "Settings", icon: Settings },
  ],
}

export function DashboardLayout({ children }) {
  const { user, logout } = useAuth()
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!user) return null

  const navItems = roleNavItems[user.role] || []

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transform bg-card border-r transition-transform duration-200 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center gap-2 border-b px-6">
          <GraduationCap className="h-6 w-6 text-primary" />
          <span className="font-semibold text-lg">FYP System</span>
          <Button variant="ghost" size="icon" className="ml-auto lg:hidden" onClick={() => setSidebarOpen(false)}>
            <X className="h-5 w-5" />
          </Button>
        </div>
        <nav className="flex flex-col gap-1 p-4">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/95 backdrop-blur px-4 lg:px-6">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
            <Menu className="h-5 w-5" />
          </Button>

          <div className="flex-1" />

          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    {user.name
                      ?.split(" ")
                      .map((n) => n[0])
                      .join("") || "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden text-left md:block">
                  <p className="text-sm font-medium">{user.name}</p>
                  <p className="text-xs text-muted-foreground">{user.role}</p>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={logout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        {/* Page content */}
        <main className="p-4 lg:p-6">{children}</main>
      </div>
    </div>
  )
}
