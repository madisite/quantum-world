import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  CircleHelp,
  Compass,
  FileText,
  FolderKanban,
  LayoutGrid,
  Lightbulb,
  Search,
  Sparkles,
  Star,
  Wand2,
} from "lucide-react";
import { Link } from "react-router-dom";

const templates = [
  { title: "Launch brief", type: "Marketing", description: "A ready-to-use launch checklist for new product rollouts.", accent: "bg-[#efeaff] text-[#725de6]" },
  { title: "Sprint plan", type: "Operations", description: "Align milestones, owners, and review gates across teams.", accent: "bg-[#fff0e5] text-[#ec8e4d]" },
  { title: "Research synthesis", type: "Insights", description: "Turn interview notes into crisp, decisive recommendations.", accent: "bg-[#eaf7f2] text-[#3ea784]" },
];

const insights = [
  { title: "How teams turn context into momentum", readTime: "4 min read", tag: "Strategy" },
  { title: "Three ways to scale creative reviews", readTime: "6 min read", tag: "Workflow" },
  { title: "Design systems that actually ship faster", readTime: "5 min read", tag: "Design" },
];

const faqs = [
  "How do I start a new workspace project?",
  "Which templates are best for cross-functional launches?",
  "Can I share insights and team playbooks internally?",
];

export default function Resources() {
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

        <div className="mt-10 space-y-1">
          <p className="px-3 pb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#a0a2ae]">Workspace</p>
          <Link to="/workspace" className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#777987] transition hover:bg-gray-50">
            <LayoutGrid size={17} />
            Overview
          </Link>
          <Link to="/workspace" className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#777987] transition hover:bg-gray-50">
            <FolderKanban size={17} />
            Projects
          </Link>
        </div>

        <div className="mt-8 space-y-1">
          <p className="px-3 pb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#a0a2ae]">Resources</p>
          {[
            { label: "Templates", icon: FileText },
            { label: "Insights", icon: Lightbulb },
            { label: "Guide & help", icon: CircleHelp },
          ].map(({ label, icon: Icon }) => (
            <button key={label} className="flex w-full items-center gap-3 rounded-lg bg-[#f2f1ff] px-3 py-2.5 text-sm font-medium text-[#6757e8]">
              <Icon size={17} />
              {label}
            </button>
          ))}
        </div>

        <div className="mt-auto rounded-2xl border border-[#eeedf4] bg-[#fafaff] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eae6ff] text-[#6757e8]">
              <Wand2 size={18} />
            </div>
            <div>
              <p className="text-xs font-bold text-[#212331]">Quantum AI</p>
              <p className="text-[11px] text-[#8d8e9b]">Smart workflows</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="lg:ml-[250px]">
        <header className="flex h-[76px] items-center justify-between border-b border-[#e8e9f0] bg-white px-6 sm:px-10">
          <div className="flex items-center gap-3">
            <span className="text-sm text-[#9a9ba7]">Resources</span>
            <span className="text-[#c4c5ce]">/</span>
            <span className="text-sm font-semibold">Library</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-lg border border-[#e8e9f0] bg-[#f8f8fd] px-3 py-2 text-xs text-[#7d7f8b] sm:flex">
              <Search size={14} />
              Search resources
            </div>
            <Link to="/workspace" className="flex items-center gap-2 rounded-xl bg-[#6757e8] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200">
              Open workspace
            </Link>
          </div>
        </header>

        <div className="mx-auto max-w-[1380px] px-6 py-9 sm:px-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-sm font-medium text-[#888a98]">Quantum knowledge hub</p>
              <h1 className="text-3xl font-bold tracking-[-0.04em] sm:text-[34px]">Build faster with better context.</h1>
              <p className="mt-2 max-w-xl text-sm text-[#858694]">
                Explore templates, expert insights, and guidance designed to help your team move from planning to action with less friction.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-[#e5e7f1] bg-white px-4 py-3 text-sm font-medium text-[#6757e8] shadow-sm">
              <Star size={16} className="fill-current" />
              Curated for product teams
            </div>
          </div>

          <section className="mt-9 grid gap-4 md:grid-cols-3">
            <Stat icon={<FolderKanban size={18} />} value="24" label="Reusable templates" tone="purple" />
            <Stat icon={<BookOpen size={18} />} value="12" label="Fresh insights" tone="orange" />
            <Stat icon={<Compass size={18} />} value="4.9/5" label="Member satisfaction" tone="green" />
          </section>

          <section className="mt-8 grid gap-6 xl:grid-cols-[1.35fr_0.9fr]">
            <div className="rounded-2xl border border-[#e8e9f0] bg-white p-6 shadow-[0_4px_22px_rgba(38,35,79,0.03)]">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-bold">Popular templates</h2>
                  <p className="mt-1 text-xs text-[#9698a5]">Fast starts for the work that matters most</p>
                </div>
                <button className="flex items-center gap-1 text-xs font-semibold text-[#6757e8]">
                  Browse all
                  <ArrowRight size={14} />
                </button>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {templates.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-[#ececf4] bg-[#fcfcff] p-4">
                    <div className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${item.accent}`}>{item.type}</div>
                    <h3 className="mt-4 text-sm font-bold">{item.title}</h3>
                    <p className="mt-2 text-xs leading-5 text-[#8e919d]">{item.description}</p>
                    <button className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#6757e8]">
                      Use template
                      <ArrowRight size={13} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#e8e9f0] bg-white p-6 shadow-[0_4px_22px_rgba(38,35,79,0.03)]">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-bold">Quick actions</h2>
                  <p className="mt-1 text-xs text-[#9698a5]">Jump into the right workflow</p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <ActionRow icon={<BriefcaseBusiness size={16} />} label="Workspace checklist" detail="3 steps left" />
                <ActionRow icon={<FileText size={16} />} label="Creative brief" detail="Template library" />
                <ActionRow icon={<CircleHelp size={16} />} label="Help center" detail="1 new answer" />
              </div>
            </div>
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border border-[#e8e9f0] bg-white p-6 shadow-[0_4px_22px_rgba(38,35,79,0.03)]">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-bold">Latest insights</h2>
                  <p className="mt-1 text-xs text-[#9698a5]">Fresh reading for your next decision</p>
                </div>
                <button className="text-xs font-semibold text-[#6757e8]">View updates</button>
              </div>

              <div className="mt-5 space-y-4">
                {insights.map((item) => (
                  <div key={item.title} className="flex items-start justify-between gap-4 rounded-xl border border-[#edf0f4] p-3">
                    <div>
                      <span className="inline-block rounded-full bg-[#f4f4fa] px-2 py-1 text-[10px] font-semibold text-[#7a7d8f]">{item.tag}</span>
                      <h3 className="mt-3 text-sm font-bold">{item.title}</h3>
                    </div>
                    <div className="text-right text-[11px] text-[#8d8e9b]">
                      {item.readTime}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#e8e9f0] bg-white p-6 shadow-[0_4px_22px_rgba(38,35,79,0.03)]">
              <h2 className="font-bold">Need a quick answer?</h2>
              <p className="mt-1 text-xs text-[#9698a5]">Common guidance from the team</p>

              <div className="mt-5 space-y-3">
                {faqs.map((question) => (
                  <div key={question} className="rounded-xl border border-[#edf0f4] bg-[#fafaff] px-3 py-2.5 text-sm font-medium text-[#34394a]">
                    {question}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function Stat({ icon, value, label, tone }: { icon: React.ReactNode; value: string; label: string; tone: "purple" | "orange" | "green" }) {
  const tones = {
    purple: "bg-[#efeaff] text-[#6d5de8]",
    orange: "bg-[#fff0e5] text-[#eb8d4a]",
    green: "bg-[#e8f7f1] text-[#3da378]",
  };

  return (
    <div className="rounded-2xl border border-[#e8e9f0] bg-white p-5 shadow-[0_4px_22px_rgba(38,35,79,0.03)]">
      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${tones[tone]}`}>{icon}</div>
      <div className="mt-5 flex items-end justify-between gap-3">
        <span className="text-2xl font-bold">{value}</span>
        <span className="text-[11px] font-semibold text-[#4a4d5e]">Live</span>
      </div>
      <p className="mt-1 text-xs text-[#8e919d]">{label}</p>
    </div>
  );
}

function ActionRow({ icon, label, detail }: { icon: React.ReactNode; label: string; detail: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-[#edf0f4] bg-[#fafaff] p-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#efeaff] text-[#6757e8]">{icon}</div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-[#2c2f3d]">{label}</p>
        <p className="text-[11px] text-[#8d8e9b]">{detail}</p>
      </div>
      <ArrowRight size={14} className="text-[#7d7e8b]" />
    </div>
  );
}
