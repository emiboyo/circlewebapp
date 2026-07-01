import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, Button, Card, AdminTable, Progress, ReportCard, StatusBadge } from "../../../components/ui";
import { adminPages } from "../../../lib/data";

const labels: Record<string, string> = {
  dashboard: "Admin Dashboard",
  users: "Users",
  verifications: "Verifications",
  profiles: "Profiles",
  photos: "Photos",
  reports: "Reports",
  moderation: "Moderation",
  education: "Education",
  questions: "Questions",
  subscriptions: "Subscriptions",
  payments: "Payments",
  analytics: "Analytics",
  "quiz-results": "Quiz results",
  "audit-logs": "Audit logs"
};

export default function AdminSection({ params }: { params: { section: string } }) {
  if (!adminPages.includes(params.section)) notFound();
  return (
    <main className="min-h-screen md:grid md:grid-cols-[250px_1fr]">
      <aside className="border-r border-ink/10 bg-ink p-5 text-white">
        <Link href="/" className="text-xl font-bold">Circle Admin</Link>
        <nav className="mt-8 grid gap-1 text-sm">{adminPages.map((page) => <Link className={`rounded-md px-3 py-2 ${page === params.section ? "bg-white/15" : "hover:bg-white/10"}`} href={`/admin/${page}`} key={page}>{labels[page]}</Link>)}</nav>
      </aside>
      <section className="p-5 md:p-8">
        <div className="mb-6 flex items-center justify-between gap-3"><div><Badge>Role protected</Badge><h1 className="mt-2 text-3xl font-bold">{labels[params.section]}</h1></div><Button variant="secondary">Export</Button></div>
        {params.section === "dashboard" ? <Dashboard /> : params.section === "quiz-results" ? <QuizResults /> : params.section === "reports" || params.section === "moderation" ? <Reports title={labels[params.section]} /> : <AdminTable title={labels[params.section]} />}
      </section>
    </main>
  );
}

function QuizResults() {
  const paths = [
    ["Readiness Builder", 42],
    ["Intentional Matcher", 31],
    ["Communication Grower", 18],
    ["Relationship Growth", 14],
    ["Guided Support", 9]
  ] as const;

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {["Total quiz completions", "Top path", "Registration conversion"].map((label, index) => <Card key={label}><p className="text-sm text-ink/60">{label}</p><p className="mt-2 text-3xl font-bold">{["114", "Readiness", "Placeholder"][index]}</p></Card>)}
      <Card className="lg:col-span-2">
        <h2 className="text-xl font-semibold">Distribution by path</h2>
        <div className="mt-5 space-y-4">{paths.map(([label, value]) => <div key={label}><div className="mb-2 flex justify-between text-sm"><span>{label}</span><span>{value}%</span></div><Progress value={value} /></div>)}</div>
      </Card>
      <Card>
        <h2 className="text-xl font-semibold">Most common answers</h2>
        <div className="mt-4 flex flex-wrap gap-2"><Badge>Readiness</Badge><Badge>Communication</Badge><Badge>Shared values</Badge><Badge>Structure</Badge></div>
        <p className="mt-4 text-sm text-ink/70">Live API endpoint: GET /admin/quiz-results.</p>
      </Card>
      <Card className="lg:col-span-3">
        <h2 className="text-xl font-semibold">Latest quiz results</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-ink/10 text-ink/60"><tr><th className="py-2">Path</th><th>Stage</th><th>Primary need</th><th>Conversion</th></tr></thead>
            <tbody>
              {["Readiness Builder", "Intentional Matcher", "Communication Grower"].map((path, index) => (
                <tr className="border-b border-ink/5" key={path}><td className="py-3">{path}</td><td>{["Single preparing", "Single dating", "Currently dating"][index]}</td><td>{["Self understanding", "Meet compatible people", "Communication"][index]}</td><td><Badge tone={index === 1 ? "success" : "warning"}>{index === 1 ? "Registered" : "Pending"}</Badge></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function Reports({ title }: { title: string }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
      <ReportCard reason={title === "Reports" ? "Reported message" : "Moderation review"} />
      <Card>
        <h2 className="text-xl font-semibold">Action queue</h2>
        <div className="mt-4 flex flex-wrap gap-2"><StatusBadge status="OPEN" /><StatusBadge status="IN_REVIEW" /><StatusBadge status="RESOLVED" /></div>
        <p className="mt-3 text-sm text-ink/70">Suspend, ban, remove photos, resolve reports, and write moderation actions with audit logs.</p>
      </Card>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {["Users", "Open reports", "Matches"].map((label, index) => <Card key={label}><p className="text-sm text-ink/60">{label}</p><p className="mt-2 text-3xl font-bold">{[11, 1, 1][index]}</p></Card>)}
      <Card className="lg:col-span-2"><h2 className="text-xl font-semibold">Moderation health</h2><div className="mt-4"><Progress value={72} /></div><p className="mt-3 text-sm text-ink/70">Admin actions create audit logs. Reports can be reviewed, resolved, suspended, or dismissed.</p></Card>
      <Card><h2 className="text-xl font-semibold">Content</h2><p className="mt-2 text-sm text-ink/70">Manage education modules, readiness questions, and values questions.</p></Card>
    </div>
  );
}
