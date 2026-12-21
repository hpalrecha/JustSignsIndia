import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Briefcase, Clock, IndianRupee, MapPin } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { experienceLabel, fetchRoles, type CareerRole } from "@/lib/hiring-api";

export default function Careers() {
  const [roles, setRoles] = useState<CareerRole[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Careers | Just Signs India";
    fetchRoles().then(setRoles).catch((e) => setError(e.message));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="bg-gradient-to-br from-primary/10 via-background to-background py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Careers at Just Signs India</p>
          <h1 className="mb-6 font-serif text-5xl font-bold md:text-6xl" data-testid="text-careers-hero-title">
            Build the brands people see every day
          </h1>
          <p className="mx-auto max-w-3xl text-xl text-muted-foreground">
            3M wrap films, PPF, window films and signage, with partners in 82+ cities. Pick a role, send your resume, and take a short
            video interview whenever it suits you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="mb-6 font-serif text-2xl font-bold">Open roles</h2>
        {error && <p className="text-red-600">Could not load roles. Please refresh the page.</p>}
        {roles === null && !error && <p className="text-muted-foreground">Loading roles…</p>}
        {roles?.length === 0 && (
          <div className="rounded-xl border p-8 text-center text-muted-foreground">
            No roles are open right now. Follow Just Signs India on LinkedIn for new openings.
          </div>
        )}
        <ul className="space-y-4">
          {roles?.map((r) => (
            <li key={r.id}>
              <Link
                href={`/careers/${r.slug}`}
                className="group block rounded-xl border p-5 transition hover:border-primary hover:shadow-md"
                data-testid={`link-career-${r.slug}`}
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">{r.designation}</p>
                <h3 className="mt-1 text-xl font-bold group-hover:text-primary">{r.title}</h3>
                {r.summary && <p className="mt-2 text-muted-foreground">{r.summary}</p>}
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
                  {r.location && <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" />{r.location}</span>}
                  {r.workMode && <span className="inline-flex items-center gap-1"><Briefcase className="h-4 w-4" />{r.workMode}</span>}
                  {r.employmentType && <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" />{r.employmentType}</span>}
                  {experienceLabel(r.experienceMin, r.experienceMax) && <span>{experienceLabel(r.experienceMin, r.experienceMax)}</span>}
                  {r.salary && <span className="inline-flex items-center gap-1"><IndianRupee className="h-4 w-4" />{r.salary.replace(/₹/g, "")}</span>}
                  <span className="ml-auto inline-flex items-center gap-1 font-semibold text-primary">View & apply <ArrowRight className="h-4 w-4" /></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {[
            ["Apply", "Send your resume in two minutes. No account needed."],
            ["Interview", "If your profile matches, you get a link to a 15–20 minute video interview with our AI interviewer. Take it when you are ready."],
            ["Meet the team", "Our hiring team reviews every interview and contacts shortlisted candidates."],
          ].map(([t, d], i) => (
            <div key={t}>
              <p className="text-sm font-semibold text-primary">Step {i + 1}</p>
              <p className="mt-1 font-bold">{t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
