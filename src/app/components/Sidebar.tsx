'use client'

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  Gauge,
  Activity,
  Bug,
  Store,
  UserPlus,
  Users,
  ScrollText,
  Landmark,
  ChevronDown,
  ChevronUp,
  Menu,
  LogOut
} from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"

// ---------------- Navigation Items ----------------
const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: Gauge },
  { name: "Live Terminal", href: "/live", icon: Activity },
  { name: "Demo Terminal", href: "/demo", icon: Bug },
  { name: "Debug Terminal", href: "/debug", icon: Bug },
  { name: "Store Terminal", href: "/store", icon: Store },
  { name: "Faulty Terminal", href: "/faulty", icon: Bug },
]

interface SidebarProps {
  showLogout?: boolean
  role?: string
}

// ---------------- Logout Function ----------------
const logout = async () => {
  try {
    const token = localStorage.getItem("access_token")
    if (token) {
      await fetch("http://127.0.0.1:8000/auth/logout", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })
    }
  } catch (err) {
    console.error("Logout API error:", err)
  } finally {
    localStorage.removeItem("access_token")
    window.location.replace("/login")
  }
}

// ---------------- Desktop Sidebar ----------------
export function Sidebar({ showLogout, role }: SidebarProps) {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = React.useState(false)
  const [systemOpen, setSystemOpen] = React.useState(false)

  const NavLinks = () => (
    <nav className="flex flex-col space-y-2 mt-6 px-3">
      {navItems.map((item) => {
        const Icon = item.icon
        const active = pathname.startsWith(item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg py-2 px-2 text-sm font-medium transition cursor-pointer",
              active
                ? "bg-[#E0E7FF] text-[#1F628E]"
                : "text-gray-800 hover:bg-[#E0E7FF] hover:text-[#1F628E]"
            )}
          >
            <Icon className="h-5 w-5" />
            {!collapsed && <span>{item.name}</span>}
          </Link>
        )
      })}

      {role === "superadmin" && (
        <div>
          <button
            onClick={() => setSystemOpen(!systemOpen)}
            className={cn(
              "flex items-center justify-between w-full rounded-lg py-2 px-2 text-sm font-medium transition cursor-pointer",
              pathname.startsWith("/user-log") || pathname.startsWith("/users")
                ? "bg-[#E0E7FF] text-[#1F628E]"
                : "text-gray-800 hover:bg-[#E0E7FF] hover:text-[#1F628E]"
            )}
          >
            <div className="flex items-center gap-3">
              <Landmark className="h-5 w-5" />
              {!collapsed && <span>System</span>}
            </div>
            {!collapsed && (systemOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />)}
          </button>

          {systemOpen && !collapsed && (
            <div className="ml-9 mt-1 space-y-1">
              <Link
                href="/user-log"
                className="flex items-center gap-2 rounded-md py-1.5 px-2 text-sm text-gray-800 hover:bg-[#E0E7FF] hover:text-[#1F628E]"
              >
                <ScrollText className="h-4 w-4" /> <span>View Log</span>
              </Link>
              <Link
                href="/user-show"
                className="flex items-center gap-2 rounded-md py-1.5 px-2 text-sm text-gray-800 hover:bg-[#E0E7FF] hover:text-[#1F628E]"
              >
                <Users className="h-4 w-4" /> <span>View Users</span>
              </Link>
              <Link
                href="/users-add"
                className="flex items-center gap-2 rounded-md py-1.5 px-2 text-sm text-gray-800 hover:bg-[#E0E7FF] hover:text-[#1F628E]"
              >
                <UserPlus className="h-4 w-4" /> <span>Add User</span>
              </Link>
            </div>
          )}
        </div>
      )}

      {showLogout && (
        <Button
          onClick={logout}
          className="w-full bg-[#1F628E] hover:bg-[#164A73] cursor-pointer text-white mt-6 flex items-center justify-center gap-2"
        >
          <LogOut className="h-4 w-4" /> Logout
        </Button>
      )}
    </nav>
  )

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col border-r border-gray-300 bg-[#AEC6CF] text-gray-800 transition-all duration-300 fixed top-0 left-0 p-4 shadow-md rounded-r-2xl",
        collapsed ? "w-20" : "w-56"
      )}
      style={{ height: "100vh" }}
    >
      {/* Logo + Text */}
      <div className="flex flex-col items-center mb2- mt-2">
        <img
          src="/BGI-logo1.png"
          alt="BGI Logo1"
          className="h-30 w-auto object-contain mb-2"
        />
        {!collapsed && (
          <span className="text-md font-semibold text-[#1F628E] text-center">
            
          </span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        <NavLinks />
      </div>

      {!collapsed && (
        <div className="text-center text-xs text-gray-700 mt-4 mb-2">
          VERSION: 1.0.1
        </div>
      )}
    </aside>
  )
}

// ---------------- Mobile Sidebar ----------------
export function MobileSidebarButton({ role }: { role?: string }) {
  const [open, setOpen] = React.useState(false)
  const [systemOpen, setSystemOpen] = React.useState(false)
  const pathname = usePathname()

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="default"
          size="icon"
          className="md:hidden fixed top-4 right-4 z-50 rounded-full shadow-lg bg-[#1F628E] text-white cursor-pointer"
        >
          <Menu className="h-6 w-6" />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="left"
        className="w-52 p-6 bg-[#AEC6CF] text-gray-800 border-none"
      >
        <div className="flex flex-col items-center mb-4">
          <img
            src="/BGI-logo1.png"
            alt="BGI Logo"
            className="h-16 w-auto object-contain mb-1"
          />
          <span className="text-sm font-semibold text-[#1F628E]">
            TERMINAL PORTAL
          </span>
        </div>

        <nav className="flex flex-col space-y-3 px-2">
          {navItems.map((item) => {
            const active = pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition cursor-pointer",
                  active
                    ? "bg-[#E0E7FF] text-[#1F628E]"
                    : "text-gray-800 hover:bg-[#E0E7FF] hover:text-[#1F628E]"
                )}
              >
                {item.name}
              </Link>
            )
          })}

          {role === "superadmin" && (
            <div>
              <button
                onClick={() => setSystemOpen(!systemOpen)}
                className="flex items-center justify-between w-full rounded-md px-3 py-2 text-sm font-medium cursor-pointer hover:bg-[#E0E7FF]"
              >
                <span>System</span>
                {systemOpen ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>

              {systemOpen && (
                <div className="ml-5 mt-1 space-y-1">
                  <Link
                    href="/user-log"
                    onClick={() => setOpen(false)}
                    className="block text-gray-800 hover:text-[#1F628E]"
                  >
                    View Log
                  </Link>
                  <Link
                    href="/users"
                    onClick={() => setOpen(false)}
                    className="block text-gray-800 hover:text-[#1F628E]"
                  >
                    View Users
                  </Link>
                  <Link
                    href="/users-add"
                    onClick={() => setOpen(false)}
                    className="block text-gray-800 hover:text-[#1F628E]"
                  >
                    Add User
                  </Link>
                </div>
              )}
            </div>
          )}

          {role && (
            <Button
              onClick={logout}
              className="w-full bg-[#1F628E] hover:bg-[#164A73] cursor-pointer text-white mt-6 flex items-center justify-center gap-2"
            >
              <LogOut className="h-4 w-4" /> Logout
            </Button>
          )}
        </nav>

        <div className="text-center text-xs text-gray-700 mt-6">VERSION: 1.0.1</div>
      </SheetContent>
    </Sheet>
  )
}
