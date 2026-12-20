import React from "react";
import { usePageMeta } from "../hooks/usePageMeta";
import { BackLink } from "./ProjectDetail";

// Rules for this page (from Colin): no client code, screenshots, internal URLs, AWS account
// details, patient/clinician data, dollar amounts, or reporting lines. Security work is
// described as hardening only, never as fixing an incident.
//
// TODO(Colin): do you have permission to link the App Store / Play Store listings for the
// clinician and facility apps? If yes, add them to the "Links" note at the bottom.

const owns = [
  "Two React Native / Expo mobile apps: one for clinicians, one for care facilities.",
  "A NestJS REST API with Prisma and PostgreSQL.",
  "Two React / TypeScript web portals, hosted on AWS Amplify.",
  "The AWS infrastructure, CI/CD, and release process for all of it.",
  "The technical roadmap, plus the proposal and release plan for each stage of work.",
];

const sections = [
  {
    id: "release",
    title: "Release process",
    items: [
      "Built a separate staging environment: its own VPC, ECS service, RDS database, load balancer, Amplify portals, and Auth0 tenant with seeded test data.",
      "Environment switches keep staging from sending real texts or push notifications.",
      "Every deploy goes to staging first, then gets promoted to production through GitHub Actions.",
      "The deploy user has least-privilege IAM permissions, and image tags are immutable.",
      "Mobile releases ship through Expo EAS: over-the-air updates for JS changes, store builds for native ones.",
    ],
  },
  {
    id: "testing",
    title: "Testing and CI",
    items: [
      "Grew the API's Jest suite from 87 to 838 tests.",
      "Added required CI checks to all five repos, so nothing merges on a red build.",
    ],
  },
  {
    id: "security",
    title: "Security hardening",
    items: [
      "Restricted database network access to an allowlist.",
      "Rotated credentials. API authentication runs only through Auth0.",
      "Clinician documents are served through short-lived S3 signed URLs.",
      "Added PostgreSQL audit logging (pgaudit plus 18 audit triggers) with CloudWatch alarms.",
      "Added facility-scoped authorization to the shifts API. It ran in log-only mode first, then I turned on enforcement.",
    ],
  },
  {
    id: "features",
    title: "Shipped features",
    items: [
      "Reliability scoring with automatic temporary account blocks, tested on staging before launch.",
      "GPS-verified clock-in and clock-out.",
      "Break tracking that carries through to invoices.",
      "Cut the facility app's calendar API calls from 126 to 18 per load with batching, caching, and HTTP 429 backoff.",
    ],
  },
];

function Box({ title, sub, accent }) {
  return (
    <div className={`arch-box ${accent ? `arch-box-${accent}` : ""}`}>
      <span className="arch-box-title">{title}</span>
      {sub && <span className="arch-box-sub">{sub}</span>}
    </div>
  );
}

function Arrow({ label }) {
  return (
    <div className="arch-arrow" aria-hidden="true">
      <span className="arch-arrow-line" />
      {label && <span className="arch-arrow-label">{label}</span>}
    </div>
  );
}

function ArchitectureDiagram() {
  return (
    <figure className="arch" aria-labelledby="arch-caption">
      <div className="arch-env-row">
        <div className="arch-env">
          <span className="arch-env-label">Each environment: staging and production</span>

          <div className="arch-row arch-row-3">
            <Box title="Clinician app" sub="React Native · Expo" accent="blue" />
            <Box title="Facility app" sub="React Native · Expo" accent="blue" />
            <Box title="2 web portals" sub="React · TypeScript · Amplify" accent="purple" />
          </div>

          <Arrow label="HTTPS · Auth0 tokens" />

          <div className="arch-row arch-row-1">
            <Box title="Load balancer" />
          </div>

          <Arrow />

          <div className="arch-row arch-row-1">
            <Box title="NestJS API" sub="Prisma · running on AWS ECS" accent="green" />
          </div>

          <Arrow />

          <div className="arch-row arch-row-2">
            <Box title="PostgreSQL on RDS" sub="pgaudit · audit triggers" accent="cyan" />
            <Box title="S3 documents" sub="short-lived signed URLs" accent="cyan" />
          </div>

          <div className="arch-side">CloudWatch alarms on audit events</div>
        </div>
      </div>

      <div className="arch-pipeline">
        <span className="arch-pipeline-label">GitHub Actions</span>
        <ol className="arch-steps">
          <li>Required CI checks</li>
          <li>Build image (immutable tag)</li>
          <li>Deploy to staging</li>
          <li>Promote to production</li>
        </ol>
      </div>

      <figcaption id="arch-caption" className="arch-caption">
        Simplified view. Two mobile apps and two web portals call one NestJS API behind a load
        balancer. Staging and production are separate copies of this stack, and GitHub Actions
        promotes changes from staging to production.
      </figcaption>
    </figure>
  );
}

export default function VitalHive() {
  usePageMeta({
    title: "Vital Hive case study | Colin McIntyre",
    description:
      "How Colin McIntyre builds and runs Vital Hive's healthcare staffing platform as sole engineer: two React Native apps, a NestJS API, two React portals on AWS.",
    path: "/vital-hive",
  });

  return (
    <article className="project-detail">
      <BackLink />

      <header className="project-detail-header">
        <p className="section-label">Case study · Professional work</p>
        <h1 className="project-detail-title">Vital Hive</h1>
        <p className="project-detail-desc">
          A healthcare shift-staffing platform that connects clinicians with care facilities that
          need shifts covered.
        </p>
        <p className="detail-meta">
          Chief Technology Officer (part-time contract) · Sep 2026 – Present · Sole engineer at a
          small startup
        </p>
      </header>

      <ul className="stat-row" aria-label="Results">
        <li><strong>87 → 838</strong><span>API tests</span></li>
        <li><strong>126 → 18</strong><span>calendar API calls per load</span></li>
        <li><strong>5 / 5</strong><span>repos with required CI</span></li>
        <li><strong>2 · 1 · 2</strong><span>mobile apps · API · web portals</span></li>
      </ul>

      <section className="detail-section" aria-labelledby="owns">
        <h2 id="owns" className="detail-section-title">What I own</h2>
        <p className="detail-text">
          I joined as a contract developer and was promoted to CTO in December 2026. I'm still the
          only engineer, so the title means I write the code and make the technical calls.
        </p>
        <ul className="feature-list">
          {owns.map((o) => (
            <li key={o} className="feature-item">{o}</li>
          ))}
        </ul>
      </section>

      <section className="detail-section" aria-labelledby="arch">
        <h2 id="arch" className="detail-section-title">Architecture</h2>
        <ArchitectureDiagram />
      </section>

      {sections.map((s) => (
        <section key={s.id} className="detail-section" aria-labelledby={s.id}>
          <h2 id={s.id} className="detail-section-title">{s.title}</h2>
          <ul className="feature-list">
            {s.items.map((i) => (
              <li key={i} className="feature-item">{i}</li>
            ))}
          </ul>
        </section>
      ))}

      <section className="detail-section" aria-labelledby="stack">
        <h2 id="stack" className="detail-section-title">Stack</h2>
        <ul className="tag-list">
          {["React Native", "Expo / EAS", "TypeScript", "NestJS", "Prisma", "PostgreSQL", "React", "AWS ECS", "RDS", "Amplify", "S3", "CloudWatch", "Auth0", "GitHub Actions", "Jest"].map((t) => (
            <li key={t} className="tag">{t}</li>
          ))}
        </ul>
        <p className="detail-text detail-muted">
          This is client work, so there's no source code or screenshots here. I'm happy to walk
          through any of it in an interview.
        </p>
      </section>
    </article>
  );
}
