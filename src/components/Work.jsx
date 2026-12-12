import React from "react";
import Reveal from "./Reveal";
import CaseStudy from "./CaseStudy";
import InsightStage from "./stages/InsightStage";
import AskStage from "./stages/AskStage";
import WatchStage from "./stages/WatchStage";
import VanforceStage from "./stages/VanforceStage";
import TseepStage from "./stages/TseepStage";

export default function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 id="work-title">Selected work</h2>
          <p>
            Client details stay private, so each project has a short animation of how it
            works instead of screenshots. The data in them is made up. Scroll and they play.
          </p>
        </Reveal>

        <Reveal className="family">
          <h3>Entaura <span>three services, one platform</span></h3>
          <p>
            Entaura shares sign-in, organizations and AI-provider settings across its products.
            <strong> Insight</strong> is the one people open every day. <strong>Ask</strong> and <strong>Watch</strong> plug
            into it: Ask finds evidence in documents, Watch keeps an eye on the data.
          </p>
        </Reveal>

        <CaseStudy
          id="insight"
          kind="Entaura · Analytics"
          name="Insight"
          tagline="Ask your company's data a question and get an answer you can trace."
          intro="Insight is a multi-tenant analytics assistant. A company connects its databases, shapes the data in a model, then chats with it. There is no free-form text-to-SQL: the agent picks certified metrics from a closed vocabulary and a semantic layer writes the query, so every number can be checked."
          built={[
            "Access control: knowledge-base grants enforced across the document and chat APIs, and organization-level permissions limited to platform admins.",
            "The monitor-creation flow in the UI, which hands a plain-language rule over to Watch.",
            "The Insight side of the Ask and Watch integrations, including document search and signed evidence.",
          ]}
          stack="Python agent, ClickHouse, dbt, PostgreSQL, Airbyte, React, TypeScript, ECharts"
        >
          <InsightStage />
        </CaseStudy>

        <CaseStudy
          id="ask"
          kind="Entaura · Documents"
          name="Ask"
          tagline="Search over uploaded documents, with the receipts."
          intro="Ask parses, indexes and searches the files a team uploads to a knowledge base. It returns evidence and citations only. Insight writes the answer and keeps each citation linked to the message that used it. The same service powers the support assistant inside Vanforce's admin portal."
          built={[
            "Search and signed-evidence calls on the Insight side, so a citation opens the exact source it came from.",
            "Permission checks around documents, so people only reach evidence from knowledge bases they have been granted.",
          ]}
          stack="Python, PostgreSQL with pgvector, S3-compatible storage, a background document worker"
        >
          <AskStage />
        </CaseStudy>

        <CaseStudy
          id="watch"
          kind="Entaura · Monitoring"
          name="Watch"
          tagline="Describe what to watch for. Get told when it happens."
          intro="Watch imports records through Airbyte and lets a user write a monitoring rule in plain language. An LLM interprets each change, and alerts go out through Slack, Telegram, email, webhooks or mobile push. Push only reaches people who actually have access to the underlying knowledge base."
          built={[
            "Metric validation, so a monitor can only use metrics that exist and mean what the user expects.",
            "Knowledge-base validation that understands each company's own database schema.",
            "Document-evidence verification for alerts that rest on uploaded files.",
          ]}
          stack="Python, FastAPI, SQLAlchemy, APScheduler, React, OpenAI and Claude, APNs and FCM"
        >
          <WatchStage />
        </CaseStudy>

        <CaseStudy
          id="vanforce"
          kind="Texol · Route-to-market"
          name="Vanforce"
          tagline="The platform behind a field-sales day."
          intro="Vanforce is for companies that sell and distribute from vans. It covers customers, routes, visits, orders, stock, collections, targets and reporting, across a mobile app, an admin portal and a Go backend that keeps every company's data separate."
          built={[
            "Purchasing end to end: purchase orders, goods receipts that stay editable as drafts, purchase returns and supplier payment reversals.",
            "Warehouse lots and batch tracking, and the latest purchase price per product.",
            "Backend for the central console: durable command execution, scoped role permissions with an organization-level ceiling, and a tool that inventories every tenant API route.",
            "Schedulers and notifications: attendance auto punch-out, registration reminders, support-ticket alerts and subscription trials.",
          ]}
          stack="Go, MySQL, Redis, Goose migrations, Docker, React admin portal"
        >
          <VanforceStage />
        </CaseStudy>

        <CaseStudy
          id="tseep"
          kind="Texol · Assessments"
          name="TSEEP"
          tagline="Intelligence assessments for people and for organizations."
          intro="TSEEP is a multiple-choice assessment platform that profiles cognitive strengths such as logic, reasoning, memory and problem solving, then turns the results into reports. It serves individuals and organizations through separate candidate, admin and AI services."
          built={[
            "I'm the main author of the Go backend, about three of every four commits.",
            "The organization module: entry links with encrypted tokens, credentials, service plans, credits and transactions, contract status and assessment summaries.",
            "Report generation: per-candidate and consolidated reports with weighted scoring, rendered to PDF.",
            "Referrals, payment verification and webhooks, and Redis-backed OTP rate limiting per IP.",
          ]}
          stack="Go, MySQL, Redis, Goose, Swagger, a Python AI service, React"
        >
          <TseepStage />
        </CaseStudy>
      </div>
    </section>
  );
}
