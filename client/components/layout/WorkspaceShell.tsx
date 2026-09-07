import { Bell, CalendarDays, ChevronDown, CircleHelp, Command, FolderKanban, LayoutDashboard, MoreHorizontal, Search, Settings2, Sparkles, Users } from "lucide-react";
import { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

const workspaceNav = [
  ["Overview", "/workspace", LayoutDashboard], ["Projects", "/projects", FolderKanban], ["Team", "/team", Users], ["Calendar", "/calendar", CalendarDays],
] as const;

export default function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const location = useLocation(); const navigate = useNavigate(); const [searchOpen, setSearchOpen] = useState(false);
  const current = workspaceNav.find((item) => location.pathname === item[1])?.[0] ?? (location.pathname === "/resources" ? "Resources" : "Overview");
  return <div className="min-h-screen bg-[#f7f8fc] text-[#20222d]">
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-[250px] border-r border-[#e8e9f0] bg-white px-5 py-6 lg:flex lg:flex-col">
      <div className="flex items-center gap-3 px-2"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6757e8] text-white shadow-lg shadow-indigo-200"><Sparkles size={19} /></div><span className="text-[17px] font-bold tracking-[-0.04em]">quantum<span className="text-[#6757e8]">.</span></span></div>
      <button className="mt-10 flex w-full items-center gap-3 rounded-xl bg-[#f2f1ff] px-3 py-3 text-left text-sm font-semibold text-[#6757e8]"><div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#6757e8] text-xs text-white">A</div>Acme workspace<ChevronDown className="ml-auto" size={15} /></button>
      <p className="mt-9 px-3 pb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#a0a2ae]">Workspace</p>
      <nav className="space-y-1">{workspaceNav.map(([label, path, Icon]) => <NavLink key={path} to={path} className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive ? "bg-[#f2f1ff] text-[#6757e8]" : "text-[#777987] hover:bg-gray-50"}`}><Icon size={17} />{label}{label === "Projects" && <span className="ml-auto rounded-md bg-[#ececf3] px-2 py-0.5 text-[11px] text-[#858694]">3</span>}</NavLink>)}</nav>
      <div className="mt-8"><p className="px-3 pb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#a0a2ae]">Resources</p><button onClick={() => navigate("/resources")} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#777987] hover:bg-gray-50"><CircleHelp size={17} />Guide & help</button></div>
      <div className="mt-auto space-y-1 border-t border-[#eeeef3] pt-4"><button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#777987]"><Settings2 size={17} />Settings</button><div className="mt-4 flex items-center gap-3 rounded-xl bg-[#fafaff] p-3"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f4c8a8] text-xs font-bold text-[#754630]">JD</div><div><p className="text-xs font-bold">Jordan Davis</p><p className="text-[11px] text-[#9799a6]">Admin</p></div><MoreHorizontal className="ml-auto text-[#9a9ba7]" size={16} /></div></div>
    </aside>
    <main className="lg:ml-[250px]"><header className="flex h-[76px] items-center justify-between border-b border-[#e8e9f0] bg-white px-6 sm:px-10"><div className="flex items-center gap-3"><span className="text-sm text-[#9a9ba7]">Workspace</span><span className="text-[#c4c5ce]">/</span><span className="text-sm font-semibold">{current}</span></div><div className="flex items-center gap-3">{searchOpen && <input autoFocus placeholder="Search workspace" className="w-40 rounded-lg border border-[#e1e0f1] px-3 py-2 text-xs outline-none focus:border-[#6757e8] sm:w-56" />}<button onClick={() => setSearchOpen(!searchOpen)} className="rounded-lg p-2 text-[#858694] hover:bg-gray-50"><Search size={18} /></button><button className="relative rounded-lg p-2 text-[#858694] hover:bg-gray-50"><Bell size={18} /><span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#6757e8]" /></button><NavLink to="/resources" className="hidden rounded-lg border border-[#e6e6ed] p-2 text-[#858694] sm:block"><Command size={16} /></NavLink></div></header>{children}</main>
  </div>;
}

export function PageHeader({ eyebrow, title, description, action }: { eyebrow?: string; title: React.ReactNode; description: string; action?: React.ReactNode }) { return <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div>{eyebrow && <p className="mb-2 text-sm font-medium text-[#888a98]">{eyebrow}</p>}<h1 className="text-3xl font-bold tracking-[-0.04em]">{title}</h1><p className="mt-2 text-sm text-[#858694]">{description}</p></div>{action}</div>; }
export const cardClass = "rounded-2xl border border-[#e8e9f0] bg-white p-6 shadow-[0_4px_22px_rgba(38,35,79,0.03)]";