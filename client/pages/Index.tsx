import {
  Activity,
  ArrowUpRight,
  Bell,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  Clock3,
  Command,
  FolderKanban,
  LayoutDashboard,
  MoreHorizontal,
  Plus,
  Search,
  Settings2,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

type Color = "purple" | "orange" | "green";

const nav = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Projects", icon: FolderKanban, count: "6" },
  { label: "Team", icon: Users },
  { label: "Calendar", icon: CalendarDays },
];

const resourceItems = [
  { label: "Templates", icon: FolderKanban },
  { label: "Insights", icon: Activity },
  { label: "Guide & help", icon: CircleHelp },
];

export default function Index() {
  const [activeView, setActiveView] = useState("Overview");
  const [period, setPeriod] = useState("This week");
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();

  const selectWorkspaceView = (label: string) => {
    setActiveView(label);
    navigate("/workspace");
  };

  const openResources = () => {
    navigate("/resources");
  };

  return (
    <div className="min-h-screen bg-[#f7f8fc] text-[#20222d]">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[250px] border-r border-[#e8e9f0] bg-white px-5 py-6 lg:flex lg:flex-col">
        <div className="flex items-center gap-3 px-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6757e8] text-white shadow-lg shadow-indigo-200">
            <Sparkles size={19} />
          </div>
          <span className="text-[17px] font-bold tracking-[-0.04em]">
            quantum<span className="text-[#6757e8]">.</span>
          </span>
        </div>

        <button className="mt-10 flex w-full items-center gap-3 rounded-xl bg-[#f2f1ff] px-3 py-3 text-left text-sm font-semibold text-[#6757e8]">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#6757e8] text-xs text-white">A</div>
          Acme workspace
          <ChevronDown className="ml-auto" size={15} />
        </button>

        <div className="mt-9 space-y-1">
          <p className="px-3 pb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#a0a2ae]">Workspace</p>
          {nav.map(({ label, icon: Icon, count }) => (
            <button
              key={label}
              onClick={() => selectWorkspaceView(label)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                activeView === label ? "bg-[#f2f1ff] text-[#6757e8]" : "text-[#777987] hover:bg-gray-50"
              }`}
            >
              <Icon size={17} />
              {label}
              {count && <span className="ml-auto rounded-md bg-[#ececf3] px-2 py-0.5 text-[11px] text-[#858694]">{count}</span>}
            </button>
          ))}
        </div>

        <div className="mt-8 space-y-1">
          <p className="px-3 pb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#a0a2ae]">Resources</p>
          {resourceItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={openResources}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#777987] transition hover:bg-gray-50"
            >
              <Icon size={17} />
              {label}
            </button>
          ))}
        </div>

        <div className="mt-auto space-y-1 border-t border-[#eeeef3] pt-4">
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#777987]">
            <Settings2 size={17} />
            Settings
          </button>
          <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#fafaff] p-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f4c8a8] text-xs font-bold text-[#754630]">JD</div>
            <div>
              <p className="text-xs font-bold">Jordan Davis</p>
              <p className="text-[11px] text-[#9799a6]">Admin</p>
            </div>
            <MoreHorizontal className="ml-auto text-[#9a9ba7]" size={16} />
          </div>
        </div>
      </aside>

      <main className="lg:ml-[250px]">
        <header className="flex h-[76px] items-center justify-between border-b border-[#e8e9f0] bg-white px-6 sm:px-10">
          <div className="flex items-center gap-3">
            <span className="text-sm text-[#9a9ba7]">Workspace</span>
            <span className="text-[#c4c5ce]">/</span>
            <span className="text-sm font-semibold">{activeView}</span>
          </div>

          <div className="flex items-center gap-3">
            {searchOpen && (
              <input
                autoFocus
                placeholder="Search workspace"
                className="w-40 rounded-lg border border-[#e1e0f1] px-3 py-2 text-xs outline-none focus:border-[#6757e8] sm:w-56"
              />
            )}
            <button onClick={() => setSearchOpen(!searchOpen)} className="rounded-lg p-2 text-[#858694] hover:bg-gray-50">
              <Search size={18} />
            </button>
            <button className="relative rounded-lg p-2 text-[#858694] hover:bg-gray-50">
              <Bell size={18} />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#6757e8]" />
            </button>
            <Link to="/resources" className="hidden rounded-lg border border-[#e6e6ed] p-2 text-[#858694] sm:block">
              <Command size={16} />
            </Link>
          </div>
        </header>

        <div className="mx-auto max-w-[1380px] px-6 py-9 sm:px-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-sm font-medium text-[#888a98]">Thursday, August 20, 2026</p>
              <h1 className="text-3xl font-bold tracking-[-0.04em] sm:text-[34px]">
                Good morning, Jordan <span>👋</span>
              </h1>
              <p className="mt-2 text-sm text-[#858694]">Here’s what’s happening across your workspace today.</p>
            </div>
            <button className="flex w-fit items-center gap-2 rounded-xl bg-[#6757e8] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-[#5949d5]">
              <Plus size={17} />
              New project
            </button>
          </div>

          <section className="mt-9 grid gap-4 md:grid-cols-3">
            <Stat icon={<FolderKanban size={18} />} label="Active projects" value="06" detail="2 due this week" color="purple" />
            <Stat icon={<Zap size={18} />} label="Tasks completed" value="128" detail="↑ 18% from last week" color="orange" />
            <Stat icon={<Activity size={18} />} label="Team activity" value="84%" detail="↑ 6% from last week" color="green" />
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[1.55fr_1fr]">
            <div className="rounded-2xl border border-[#e8e9f0] bg-white p-6 shadow-[0_4px_22px_rgba(38,35,79,0.03)]">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-bold">Workspace activity</h2>
                  <p className="mt-1 text-xs text-[#9698a5]">Your team’s progress over time</p>
                </div>
                <button
                  onClick={() => setPeriod(period === "This week" ? "This month" : "This week")}
                  className="flex items-center gap-2 rounded-lg border border-[#e7e7ee] px-3 py-2 text-xs font-semibold text-[#656775]"
                >
                  {period}
                  <ChevronDown size={14} />
                </button>
              </div>

              <div className="mt-8 flex items-end gap-3">
                <span className="text-3xl font-bold">1,248</span>
                <span className="mb-1 flex items-center gap-1 text-xs font-semibold text-[#36a77b]">
                  <ArrowUpRight size={14} />
                  12.5%
                </span>
              </div>

              <Chart />
            </div>

            <div className="rounded-2xl border border-[#e8e9f0] bg-white p-6 shadow-[0_4px_22px_rgba(38,35,79,0.03)]">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-bold">Upcoming</h2>
                  <p className="mt-1 text-xs text-[#9698a5]">Your next priorities</p>
                </div>
                <button className="text-xs font-semibold text-[#6757e8]">View all</button>
              </div>

              <div className="mt-5 space-y-2">
                <Task title="Finalize campaign brief" project="Website redesign" time="Today, 4:00 PM" color="bg-[#f1ecff] text-[#745be7]" />
                <Task title="Team sync & standup" project="Product launch" time="Tomorrow, 10:30 AM" color="bg-[#fff0e5] text-[#e58b51]" />
                <Task title="Review Q3 analytics" project="Growth experiments" time="Fri, Aug 22" color="bg-[#e7f6f2] text-[#38a687]" />
              </div>

              <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-[#d9d9e5] py-2.5 text-xs font-semibold text-[#777987] hover:border-[#6757e8] hover:text-[#6757e8]">
                <Plus size={14} />
                Add task
              </button>
            </div>
          </section>

          <section className="mt-6 rounded-2xl border border-[#e8e9f0] bg-white p-6 shadow-[0_4px_22px_rgba(38,35,79,0.03)]">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-bold">Your projects</h2>
                <p className="mt-1 text-xs text-[#9698a5]">Keep an eye on your team’s work</p>
              </div>
              <button className="flex items-center gap-1 text-xs font-semibold text-[#6757e8]">
                All projects
                <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <Project title="Website redesign" tag="Design" progress={72} members="4 members" color="bg-[#eeeaff]" accent="bg-[#7668e9]" />
              <Project title="Product launch" tag="Marketing" progress={48} members="6 members" color="bg-[#fff0e5]" accent="bg-[#f09b62]" />
              <Project title="Growth experiments" tag="Research" progress={86} members="3 members" color="bg-[#e6f6f1]" accent="bg-[#4ab396]" />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function Stat({ icon, label, value, detail, color }: { icon: React.ReactNode; label: string; value: string; detail: string; color: Color }) {
  const styles = {
    purple: "bg-[#eeeaff] text-[#7668e9]",
    orange: "bg-[#fff0e5] text-[#ef9962]",
    green: "bg-[#e5f6f1] text-[#3cab8b]",
  };

  return (
    <div className="rounded-2xl border border-[#e8e9f0] bg-white p-5 shadow-[0_4px_22px_rgba(38,35,79,0.03)]">
      <div className="flex items-center justify-between">
        <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${styles[color]}`}>{icon}</div>
        <MoreHorizontal className="text-[#b1b2bd]" size={17} />
      </div>
      <p className="mt-5 text-xs font-medium text-[#9294a1]">{label}</p>
      <div className="mt-1 flex items-end justify-between">
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-[11px] font-semibold text-[#35a47a]">{detail}</p>
      </div>
    </div>
  );
}

function Task({ title, project, time, color }: { title: string; project: string; time: string; color: string }) {
  return (
    <div className="flex gap-3 rounded-xl p-2 transition hover:bg-[#fafaff]">
      <div className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${color}`}>
        <Clock3 size={15} />
      </div>
      <div className="min-w-0">
        <p className="truncate text-xs font-semibold">{title}</p>
        <p className="mt-1 truncate text-[11px] text-[#9a9ba7]">
          {project} · {time}
        </p>
      </div>
      <button className="ml-auto self-center text-[#b1b2bd]">
        <MoreHorizontal size={16} />
      </button>
    </div>
  );
}

function Project({ title, tag, progress, members, color, accent }: { title: string; tag: string; progress: number; members: string; color: string; accent: string }) {
  return (
    <div className="rounded-xl border border-[#ededf3] p-4">
      <div className="flex items-center justify-between">
        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${color}`}>
          <FolderKanban size={17} className="text-[#6c61c9]" />
        </div>
        <button className="text-[#b1b2bd]">
          <MoreHorizontal size={16} />
        </button>
      </div>
      <h3 className="mt-4 text-sm font-bold">{title}</h3>
      <span className="mt-2 inline-block rounded-md bg-[#f5f5f8] px-2 py-1 text-[10px] font-semibold text-[#858694]">{tag}</span>
      <div className="mt-5 flex items-center justify-between text-[11px] text-[#9698a5]">
        <span>Progress</span>
        <span className="font-bold text-[#555763]">{progress}%</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#f0f0f5]">
        <div className={`h-full rounded-full ${accent}`} style={{ width: `${progress}%` }} />
      </div>
      <div className="mt-4 flex items-center gap-2 text-[11px] text-[#9698a5]">
        <div className="flex -space-x-1">
          <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#d9b29b] text-[8px]">M</span>
          <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#aebce2] text-[8px]">A</span>
        </div>
        {members}
      </div>
    </div>
  );
}

function Chart() {
  return (
    <div className="mt-4">
      <div className="relative h-[170px] overflow-hidden">
        <div className="absolute inset-x-0 top-8 border-t border-dashed border-[#ececf2]" />
        <div className="absolute inset-x-0 top-20 border-t border-dashed border-[#ececf2]" />
        <div className="absolute inset-x-0 top-32 border-t border-dashed border-[#ececf2]" />

        <svg viewBox="0 0 700 170" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="activityFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#7668e9" stopOpacity=".22" />
              <stop offset="1" stopColor="#7668e9" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 132 C45 128 58 112 98 120 S151 94 195 106 S246 76 285 91 S332 58 372 83 S419 61 460 72 S500 43 540 62 S585 32 630 49 S667 26 700 34 L700 170 L0 170Z"
            fill="url(#activityFill)"
          />
          <path
            d="M0 132 C45 128 58 112 98 120 S151 94 195 106 S246 76 285 91 S332 58 372 83 S419 61 460 72 S500 43 540 62 S585 32 630 49 S667 26 700 34"
            fill="none"
            stroke="#7668e9"
            strokeWidth="3"
          />
        </svg>
      </div>

      <div className="flex justify-between text-[10px] text-[#a4a5b0]">
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
        <span>Sun</span>
      </div>
    </div>
  );
}
