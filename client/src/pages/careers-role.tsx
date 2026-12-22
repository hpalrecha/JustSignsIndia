import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link, useParams } from "wouter";
import { MapPin, Briefcase, Clock, CheckCircle2, IndianRupee } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { experienceLabel, fetchRole, submitApplication, type CareerRole } from "@/lib/hiring-api";

/** Safe Markdown subset (## headings, - bullets, **bold**). No raw HTML. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
    p.startsWith("**") && p.endsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong> : <Fragment key={i}>{p}</Fragment>,
  );
}
function Markdown({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let list: string[] = [];
  let para: string[] = [];
  const flushList = () => {
    if (list.length) out.push(<ul key={`l${out.length}`} className="my-3 list-disc space-y-1.5 pl-5 marker:text-primary">{list.map((l, i) => <li key={i}>{inline(l)}</li>)}</ul>);
    list = [];
  };
  const flushPara = () => {
    if (para.length) out.push(<p key={`p${out.length}`} className="my-3">{inline(para.join(" "))}</p>);
    para = [];
  };
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    const h = line.match(/^#{1,4}\s+(.*)$/);
    const li = line.match(/^[-*•]\s+(.*)$/);
    if (h) { flushList(); flushPara(); out.push(<h3 key={`h${out.length}`} className="mb-2 mt-8 text-lg font-bold">{inline(h[1])}</h3>); }
    else if (li) { flushPara(); list.push(li[1]); }
    else if (!line) { flushList(); flushPara(); }
    else { flushList(); para.push(line); }
  }
  flushList();
  flushPara();
  return <div className="leading-relaxed text-foreground/80">{out}</div>;
}

const CONSENT =
  "I agree that Just Signs India may use AI to read my resume and run a recorded video interview, and that people on the hiring team review the results. My data is used only for hiring.";

function ApplyForm({ role }: { role: CareerRole }) {
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    if (!file) return setError("Attach your resume as a PDF or Word (.docx) file.");
    if (file.size > 5 * 1024 * 1024) return setError("Your resume is larger than 5 MB. Save it as a smaller PDF and try again.");
    if (!fd.get("consent")) return setError("Please tick the consent box to continue.");
    fd.delete("resume");
    fd.set("roleId", role.id);
    fd.set("consent", "true");
    fd.set("source", new URLSearchParams(window.location.search).get("utm_source") ?? "website");
    fd.append("resume", file); // file last
    setBusy(true);
    try {
      await submitApplication(fd);
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your application. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-xl border border-primary/40 bg-primary/5 p-6">
        <CheckCircle2 className="h-8 w-8 text-primary" />
        <h3 className="mt-3 text-xl font-bold">Thanks, we have your resume.</h3>
        <p className="mt-2 text-muted-foreground">
          You'll get an email in a few minutes. If your profile matches the role, it includes a link to a 15–20 minute video interview you can take at any time.
        </p>
      </div>
    );
  }

  const field = "w-full rounded-lg border border-input px-3 py-2.5 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";
  return (
    <form onSubmit={submit} className="space-y-4 rounded-xl border border-border p-5 shadow-sm" noValidate>
      <div>
        <label className="mb-1 block text-sm font-semibold" htmlFor="name">Full name<span className="text-red-600" aria-hidden> *</span></label>
        <input id="name" name="name" className={field} autoComplete="name" required minLength={2} />
      </div>
      <div>
        <label className="mb-1 block text-sm font-semibold" htmlFor="phone">Phone<span className="text-red-600" aria-hidden> *</span></label>
        <input id="phone" name="phone" className={field} autoComplete="tel" inputMode="tel" placeholder="+91 98xxxxxxxx" required />
      </div>
      <div>
        <label className="mb-1 block text-sm font-semibold" htmlFor="email">Email<span className="text-red-600" aria-hidden> *</span></label>
        <input id="email" name="email" type="email" className={field} autoComplete="email" required />
        <p className="mt-1 text-xs text-muted-foreground">Your interview link is sent here.</p>
      </div>
      <div>
        <span className="mb-1 block text-sm font-semibold">Resume<span className="text-red-600" aria-hidden> *</span></span>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="flex w-full items-center justify-between gap-3 rounded-lg border border-dashed border-input px-4 py-4 text-left hover:border-primary"
        >
          <span>
            <span className="block font-semibold">{file ? file.name : "Choose your resume"}</span>
            <span className="block text-xs text-muted-foreground">{file ? `${(file.size / 1024 / 1024).toFixed(1)} MB` : "PDF or Word (.docx), up to 5 MB"}</span>
          </span>
          <span className="rounded-md border border-input px-3 py-1 text-sm">{file ? "Change" : "Browse"}</span>
        </button>
        <input
          ref={fileRef}
          name="resume"
          type="file"
          className="sr-only"
          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-semibold" htmlFor="coverNote">Anything else we should know? <span className="font-normal text-muted-foreground">(optional)</span></label>
        <textarea id="coverNote" name="coverNote" rows={3} maxLength={1500} className={field} />
      </div>
      {/* Honeypot for bots: hidden from people and screen readers. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <label className="flex items-start gap-3 text-sm text-muted-foreground">
        <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-primary" />
        <span>{CONSENT}</span>
      </label>
      {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      <button type="submit" disabled={busy} className="w-full rounded-lg bg-primary px-5 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60">
        {busy ? "Sending…" : "Send application"}
      </button>
    </form>
  );
}

export default function CareerRole() {
  const { slug } = useParams<{ slug: string }>();
  const [role, setRole] = useState<CareerRole | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchRole(slug)
      .then((r) => {
        setRole(r);
        document.title = `${r.title} | Careers | Just Signs India`;
      })
      .catch((e) => setError(e.message));
  }, [slug]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="bg-gradient-to-br from-primary/10 via-background to-background py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link href="/careers" className="text-sm text-muted-foreground hover:text-primary">← All roles</Link>
          {role && (
            <>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-primary">{role.designation}</p>
              <h1 className="mt-2 font-serif text-3xl font-bold md:text-5xl">{role.title}</h1>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                {role.location && <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" />{role.location}</span>}
                {role.workMode && <span className="inline-flex items-center gap-1"><Briefcase className="h-4 w-4" />{role.workMode}</span>}
                {role.employmentType && <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" />{role.employmentType}</span>}
                {experienceLabel(role.experienceMin, role.experienceMax) && <span>{experienceLabel(role.experienceMin, role.experienceMax)}</span>}
                {role.salary && <span className="inline-flex items-center gap-1 font-semibold text-foreground"><IndianRupee className="h-4 w-4" />{role.salary.replace(/₹/g, "")}</span>}
              </div>
            </>
          )}
        </div>
      </div>
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_400px] lg:px-8">
        {error && (
          <div>
            <p className="text-lg font-semibold">This role is no longer open.</p>
            <Link href="/careers" className="mt-2 inline-block text-primary underline">See open roles</Link>
          </div>
        )}
        {!role && !error && <p className="text-muted-foreground">Loading…</p>}
        {role && (
          <>
            <article>
              {role.summary && <p className="text-lg font-medium">{role.summary}</p>}
              {role.jdMarkdown && <Markdown text={role.jdMarkdown} />}
            </article>
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <h2 className="mb-4 text-lg font-bold">Apply for this role</h2>
              <ApplyForm role={role} />
            </aside>
          </>
        )}
      </div>
      <SiteFooter />
    </div>
  );
}
