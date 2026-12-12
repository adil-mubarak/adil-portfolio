import React from "react";
import Reveal from "./Reveal";
import CaseStudy from "./CaseStudy";
import Stage from "./Stage";
import InsightScene, { insightDuration, insightPhases } from "./scenes/InsightScene";
import AskScene, { askDuration, askPhases } from "./scenes/AskScene";
import WatchScene, { watchDuration, watchPhases } from "./scenes/WatchScene";
import VanforceScene, { vanDuration, vanPhases } from "./scenes/VanforceScene";
import TseepScene, { tseepDuration, tseepPhases } from "./scenes/TseepScene";
import PanelScene, { panelDuration, panelPhases } from "./scenes/PanelScene";

export default function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 id="work-title">Work<sup>6</sup></h2>
          <p>
            Each project plays as a short animation of how it really works. Click a step to jump to it,
            or pause. Client details stay private, so the data in every animation is made up.
          </p>
        </Reveal>

        <nav className="jump" aria-label="Jump to a project">
          <span>Jump to</span>
          {[["insight", "Insight"], ["ask", "Ask"], ["watch", "Watch"], ["vanforce", "Vanforce"], ["tseep", "TSEEP"], ["panel-reader", "Panel Reader"]].map(([id, label]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </nav>

        <Reveal className="family">
          <h3>Entaura</h3>
          <p>One platform, three services that share sign-in, organizations and AI-provider settings.</p>
          <ul>
            <li><strong>Insight</strong> answers questions about company data.</li>
            <li><strong>Ask</strong> finds evidence inside documents.</li>
            <li><strong>Watch</strong> monitors data and raises alerts.</li>
          </ul>
        </Reveal>

        <CaseStudy
          id="insight"
          kind="Entaura · analytics assistant"
          name="Insight"
          tagline="Ask a company's data a question. Get an answer you can trace."
          intro="A company connects its databases, shapes the data in a model, then chats with it. There is no free-form text-to-SQL: the agent picks certified metrics from a closed vocabulary and a semantic layer writes the query, so every number can be checked."
          built={[
            "Access control: knowledge-base grants enforced across the document and chat APIs, and organization permissions limited to platform admins.",
            "The monitor-creation flow in the UI, which hands a plain-language rule to Watch.",
            "The Insight side of the Ask and Watch integrations, including document search and signed evidence.",
          ]}
          stack="Python agent, ClickHouse, dbt, PostgreSQL, Airbyte, React, TypeScript, ECharts"
        >
          <Stage title="Insight" description="A question is turned into certified metrics, compiled to SQL by a semantic layer, verified by checks, and drawn as a chart." duration={insightDuration} phases={insightPhases}>
            {(t) => <InsightScene t={t} />}
          </Stage>
        </CaseStudy>

        <CaseStudy
          id="ask"
          kind="Entaura · document search"
          name="Ask"
          tagline="Search over uploaded documents, with the receipts."
          intro="Ask parses, indexes and searches the files a team uploads. It returns evidence and citations only. Insight writes the answer and keeps each citation linked to the message that used it. The same service powers the support assistant inside Vanforce's admin portal."
          built={[
            "Search and signed-evidence calls on the Insight side, so a citation opens the exact source it came from.",
            "Permission checks around documents, so people only reach evidence from knowledge bases they have been granted.",
          ]}
          stack="Python, PostgreSQL with pgvector, S3-compatible storage, a background document worker"
        >
          <Stage title="Ask" description="A document is uploaded, split into passages, embedded as vectors, searched with a question, and returned as cited evidence." duration={askDuration} phases={askPhases}>
            {(t) => <AskScene t={t} />}
          </Stage>
        </CaseStudy>

        <CaseStudy
          id="watch"
          kind="Entaura · monitoring and alerts"
          name="Watch"
          tagline="Describe what to watch for. Get told when it happens."
          intro="Watch imports records through Airbyte and lets a user write a monitoring rule in plain language. An LLM explains each change, and alerts go out through Slack, Telegram, email, webhooks or mobile push. Push only reaches people who still have access to the underlying knowledge base."
          built={[
            "Metric validation, so a monitor can only use metrics that exist and mean what the user expects.",
            "Knowledge-base validation that understands each company's own database schema.",
            "Document-evidence verification for alerts that rest on uploaded files.",
          ]}
          stack="Python, FastAPI, SQLAlchemy, APScheduler, React, OpenAI and Claude, APNs and FCM"
        >
          <Stage title="Watch" description="A plain-language rule becomes a monitor, data syncs in, a metric crosses the threshold, an LLM explains it, and alerts are sent to channels with an access check on push." duration={watchDuration} phases={watchPhases}>
            {(t) => <WatchScene t={t} />}
          </Stage>
        </CaseStudy>

        <CaseStudy
          id="vanforce"
          kind="Texol · route-to-market platform"
          name="Vanforce"
          tagline="From a customer's order to a delivered, invoiced stop."
          intro="Vanforce runs a distributor's field operation: customers, routes, orders, stock, deliveries, collections, targets and reporting. It is a mobile app, an admin portal and a Go backend that keeps each company's data separate."
          built={[
            "The order and delivery engine: orders from the admin portal, sales app and customer app, delivery runs with stop sequencing, assign and unassign, and a Draft, Planned, Ready, Dispatched lifecycle.",
            "Delivery outcomes: complete, cancel the remaining lines, or record a failed delivery with a reason. Invoices follow what was delivered, and voids keep totals correct.",
            "Distributor orders: management, bulk updates that reject voided orders, and order reports grouped by customer. Sales invoices render as multi-language PDFs and go out over WhatsApp.",
            "Planning and reporting: load and sales suggestions from recent sales, sales target plans with import, export and auto-split, and order, delivery-run and salesman reports.",
            "Purchasing end to end, warehouse lots and batch tracking, and the central console backend with scoped permissions and durable command execution.",
          ]}
          stack="Go, MySQL, Redis, Goose migrations, Docker, React admin portal"
        >
          <Stage title="Vanforce" description="Orders are captured, assigned to a delivery run, dispatched, delivered in full, partly or not at all, then invoiced and collected." duration={vanDuration} phases={vanPhases}>
            {(t) => <VanforceScene t={t} />}
          </Stage>
        </CaseStudy>

        <CaseStudy
          id="tseep"
          kind="Texol · assessment platform"
          name="TSEEP"
          tagline="Intelligence assessments for people and for organizations."
          intro="A multiple-choice platform that profiles cognitive strengths such as logic, reasoning, memory and problem solving, then turns results into reports. It serves individuals and organizations through separate candidate, admin and AI services."
          built={[
            "I'm the main author of the Go backend, about three of every four commits.",
            "The organization module: entry links with encrypted tokens, credentials, service plans, credits and transactions, contract status and assessment summaries.",
            "Report generation: per-candidate and consolidated reports with weighted scoring, rendered to PDF.",
            "Referrals, payment verification and webhooks, and Redis-backed OTP rate limiting per IP.",
          ]}
          stack="Go, MySQL, Redis, Goose, Swagger, a Python AI service, React"
        >
          <Stage title="TSEEP" description="A candidate opens an entry link, answers questions, scores form an ability profile, many candidates are consolidated, and a PDF report is generated." duration={tseepDuration} phases={tseepPhases}>
            {(t) => <TseepScene t={t} />}
          </Stage>
        </CaseStudy>

        <CaseStudy
          id="panel-reader"
          kind="Independent · open source"
          name="Panel Reader"
          tagline="A comic reader that finds the panels for you."
          intro="Import a CBZ, CBR or PDF, mark it as comic, manga or webtoon, and Panel Reader finds each panel, lets you fix mistakes, and reads the page frame by frame. Detection runs on a Go backend with a Python AI service, or in the browser with an ONNX model."
          built={[
            "The Go backend: imports, page extraction, safe file handling, and revision-aware updates so edits from two places can't overwrite each other.",
            "A hybrid detector: a model first, then a structural gutter detector that recovers missed panels, with counts reported for review.",
            "A review editor with quality warnings, split and merge, page approval, and YOLO and COCO export.",
            "In-browser inference that matched the Python reference on all 59 manga and 131 comic test pages.",
          ]}
          stack="Go, React, Python (YOLO, RF-DETR), ONNX Runtime Web, SQLite, Docker Compose"
          link="https://github.com/adil-mubarak/panel-reader-backend"
        >
          <Stage title="Panel Reader" description="A comic archive is imported and classified, panels are detected and a missed one is recovered, the page is reviewed and approved, then read frame by frame." duration={panelDuration} phases={panelPhases}>
            {(t) => <PanelScene t={t} />}
          </Stage>
        </CaseStudy>
      </div>
    </section>
  );
}
