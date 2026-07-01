import Link from "next/link";
import { AlertTriangle, CheckCircle2, ShieldCheck } from "lucide-react";

export function Button({ children, href, variant = "primary" }: { children: React.ReactNode; href?: string; variant?: "primary" | "secondary" | "danger" }) {
  const classes = {
    primary: "bg-ink text-white hover:bg-black",
    secondary: "border border-ink/15 bg-white text-ink hover:border-coral",
    danger: "bg-red-600 text-white hover:bg-red-700"
  }[variant];
  const className = `inline-flex min-h-11 items-center justify-center rounded-md px-5 py-2 text-sm font-semibold transition ${classes}`;
  return href ? <Link className={className} href={href}>{children}</Link> : <button className={className}>{children}</button>;
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-lg border border-ink/10 bg-white p-5 shadow-soft ${className}`}>{children}</section>;
}

export function Badge({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "success" | "warning" }) {
  const classes = {
    neutral: "bg-linen text-ink",
    success: "bg-sage/12 text-sage",
    warning: "bg-coral/12 text-coral"
  }[tone];
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${classes}`}>{children}</span>;
}

export function Progress({ value }: { value: number }) {
  return <div className="h-2 rounded-full bg-linen"><div className="h-2 rounded-full bg-coral" style={{ width: `${Math.min(100, value)}%` }} /></div>;
}

export function Field({ label, type = "text", textarea = false }: { label: string; type?: string; textarea?: boolean }) {
  const inputClass = "mt-1 w-full rounded-md border border-ink/15 bg-white px-3 py-2 text-sm";
  return (
    <label className="block text-sm font-medium text-ink">
      {label}
      {textarea ? <textarea className={`${inputClass} min-h-28`} /> : <input className={inputClass} type={type} />}
    </label>
  );
}

export function SelectField({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="block text-sm font-medium text-ink">
      {label}
      <select className="mt-1 w-full rounded-md border border-ink/15 bg-white px-3 py-2 text-sm">
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

export function TextareaField({ label }: { label: string }) {
  return <Field label={label} textarea />;
}

export function Modal({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <h2 id="modal-title" className="text-xl font-semibold">{title}</h2>
      <div className="mt-3">{children}</div>
    </div>
  );
}

export function Avatar({ name, src }: { name: string; src?: string }) {
  const initials = name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  return src ? <img className="h-12 w-12 rounded-full object-cover" src={src} alt={`${name} profile`} /> : <div className="grid h-12 w-12 place-items-center rounded-full bg-linen text-sm font-bold">{initials}</div>;
}

export function StatusBadge({ status }: { status: string }) {
  const tone = ["ACTIVE", "APPROVED", "RESOLVED"].includes(status) ? "success" : ["OPEN", "PENDING", "IN_REVIEW"].includes(status) ? "warning" : "neutral";
  return <Badge tone={tone}>{status.replaceAll("_", " ").toLowerCase()}</Badge>;
}

export function ReadinessResultCard() {
  return <Card><Badge tone="success">Readiness Insight</Badge><h3 className="mt-3 text-xl font-semibold">Ready to date</h3><p className="mt-2 text-sm text-ink/70">Your result guides your next step without diagnosing or shaming.</p></Card>;
}

export function ValuesQuestionCard({ statement }: { statement: string }) {
  return <Card><h3 className="font-semibold">{statement}</h3><div className="mt-4 flex flex-wrap gap-2"><Button variant="secondary">Agree</Button><Button variant="secondary">Neutral</Button><Button variant="secondary">Disagree</Button></div></Card>;
}

export function EducationLessonCard({ title, percent }: { title: string; percent: number }) {
  return <Card><Badge>{percent}% complete</Badge><h3 className="mt-3 text-xl font-semibold">{title}</h3><p className="mt-2 text-sm text-ink/70">Short lesson, quick quiz, reflection prompt, and completion tracking.</p><div className="mt-4"><Progress value={percent} /></div></Card>;
}

export function ChatBubble({ children, mine = false }: { children: React.ReactNode; mine?: boolean }) {
  return <p className={`max-w-sm rounded-md p-3 text-sm ${mine ? "ml-auto bg-ink text-white" : "bg-cream text-ink"}`}>{children}</p>;
}

export function ConversationPromptCard({ prompt }: { prompt: string }) {
  return <Card className="bg-cream"><p className="text-sm font-semibold">Guided prompt</p><p className="mt-2 text-sm text-ink/70">{prompt}</p></Card>;
}

export function ReportCard({ reason = "Profile review" }: { reason?: string }) {
  return <Card><Badge tone="warning"><AlertTriangle className="mr-1 h-3 w-3" />Open report</Badge><h3 className="mt-3 text-lg font-semibold">{reason}</h3><p className="mt-2 text-sm text-ink/70">Review context, choose an action, and record the audit trail.</p></Card>;
}

export function ProfileCard({ person }: { person: { name: string; age: number; city: string; intention: string; shared: string[]; interests: string[]; stage: string } }) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold">{person.name}, {person.age}</h3>
          <p className="text-sm text-ink/65">{person.city} - {person.intention}</p>
        </div>
        <Badge tone="success"><ShieldCheck className="mr-1 h-3 w-3" />Verified</Badge>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">{person.shared.map((item) => <Badge key={item}>{item}</Badge>)}</div>
      <p className="mt-4 text-sm text-ink/70">You both show alignment in communication, consistency, and growth.</p>
      <div className="mt-5 flex gap-2">
        <Button variant="secondary">Pass</Button>
        <Button>Like</Button>
      </div>
    </Card>
  );
}

export function MatchExplanationCard() {
  return (
    <Card>
      <Badge tone="success"><CheckCircle2 className="mr-1 h-3 w-3" />Match explanation</Badge>
      <h3 className="mt-3 text-xl font-semibold">Long-term clarity and respectful communication</h3>
      <p className="mt-2 text-sm text-ink/70">You matched because you both value long-term clarity, personal growth, and respectful communication.</p>
      <p className="mt-4 rounded-md bg-cream p-3 text-sm">Suggested first question: What does a peaceful relationship look like to you?</p>
    </Card>
  );
}

export function AdminTable({ title }: { title: string }) {
  return (
    <Card>
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="border-b border-ink/10 text-ink/60"><tr><th className="py-2">Name</th><th>Status</th><th>Role</th><th>Action</th></tr></thead>
          <tbody>
            {["Amara", "Daniel", "Maya"].map((name, index) => (
              <tr className="border-b border-ink/5" key={name}><td className="py-3">{name}</td><td><Badge tone={index === 0 ? "success" : "warning"}>{index === 0 ? "Active" : "Review"}</Badge></td><td>User</td><td><Button variant="secondary">Review</Button></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
