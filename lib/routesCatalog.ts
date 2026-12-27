import type { TopbarSectionId } from './navigation';

export interface SubrouteChapter {
  index: string;
  title: string;
  scope: string;
}

export interface SubrouteRelatedLink {
  label: string;
  href: string;
  description: string;
}

export type SubrouteVariant =
  | 'editorial'
  | 'open-source'
  | 'contact-enterprise'
  | 'contact-company';

export interface SubrouteEntry {
  sectionId: TopbarSectionId;
  slug: string;
  href: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  kicker: string;
  headline: string;
  lead: string;
  motif?: 'lattice' | 'constellation' | 'arc';
  variant: SubrouteVariant;
  chaptersHeading: string;
  chaptersMeta: string;
  chapters: readonly SubrouteChapter[];
  relatedLinks: readonly SubrouteRelatedLink[];
}

/**
 * Authoritative content catalog for all 22 dedicated nested [slug] pages across
 * Research, Products, Developers, Enterprise, and Company (with /research serving
 * as Research Overview, completing all 23 secondary navigation entries).
 */
export const SUBROUTE_CATALOG: readonly SubrouteEntry[] = [
  // ── RESEARCH (3 nested slugs; /research is Research Overview) ──────────────
  {
    sectionId: 'research',
    slug: 'areas',
    href: '/research/areas',
    title: 'Research Areas',
    seoTitle: 'Research Areas — Research',
    seoDescription:
      'Core technical research domains at CHORD AI spanning ontology, reusable operators, human-agent interaction, and compute efficiency.',
    kicker: 'Research · Core Domains',
    headline: 'Distilling complex frontiers into repeatable structure.',
    lead: 'Every complex system shares an underlying grammar. CHORD AI organizes foundational inquiry into focused technical domains bridging silicon-level operators, persistent memory, and real human-agent collaboration.',
    motif: 'lattice',
    variant: 'editorial',
    chaptersHeading: 'Primary Inquiry Domains',
    chaptersMeta: 'Four foundational tracks across the CHORD stack',
    chapters: [
      {
        index: '01',
        title: 'Universal Patterns & Ontology',
        scope:
          'Investigating the shared structural grammar that connects computation, cognition, and durable workspace representations.',
      },
      {
        index: '02',
        title: 'Reusable Cognitive Operators',
        scope:
          'Distilling messy, open-ended frontier tasks into composable operators and specialized small models built for efficiency.',
      },
      {
        index: '03',
        title: 'Human–Agent Interaction Paradigms',
        scope:
          'Studying how humans, models, and real environments meet, verify state, and reason together beyond single-turn benchmarks.',
      },
    ],
    relatedLinks: [
      {
        label: 'Technical Reports',
        href: '/research/reports',
        description: 'Papers, whitepapers, and verified technical publications.',
      },
      {
        label: 'CHORD Ecosystem',
        href: '/products/ecosystem',
        description: 'See how research tracks compose into production architecture.',
      },
    ],
  },
  {
    sectionId: 'research',
    slug: 'reports',
    href: '/research/reports',
    title: 'Technical Reports',
    seoTitle: 'Technical Reports — Research',
    seoDescription:
      'Official papers, whitepapers, and technical reports published by CHORD AI.',
    kicker: 'Research · Publications Archive',
    headline: 'Primary technical writing grounded in verifiable work.',
    lead: 'Technical reports, architectural notes, and peer-reviewed papers authored by CHORD AI research threads are indexed here as they are formally released—strictly grounded in real findings without speculative claims.',
    variant: 'editorial',
    chaptersHeading: 'Publication Index Structure',
    chaptersMeta: 'Archival taxonomy · Verified releases only',
    chapters: [
      {
        index: '01',
        title: 'Foundational Papers & Preprints',
        scope:
          'Formal research papers covering shared context structures, long-horizon agent orchestration, and cognitive compute efficiency.',
      },
      {
        index: '02',
        title: 'System & Architecture Whitepapers',
        scope:
          'Deep technical specifications documenting the design trade-offs behind Thylas, GSC, WAM, and Rym.',
      },
      {
        index: '03',
        title: 'Evaluation Notes & Reproducibility Artifacts',
        scope:
          'Methodologies, open task suites, and empirical observations from real-world collaborative workspaces.',
      },
    ],
    relatedLinks: [
      {
        label: 'Safety & Reliability',
        href: '/research/safety',
        description: 'Verification and observability commitments across systems.',
      },
      {
        label: 'GitHub & Open Source',
        href: '/developers/open-source',
        description: 'Reference code and reusable operators for developers.',
      },
    ],
  },
  {
    sectionId: 'research',
    slug: 'safety',
    href: '/research/safety',
    title: 'Safety & Reliability',
    seoTitle: 'Safety & Reliability — Research',
    seoDescription:
      'AI safety foundations, verifiable state transitions, and system reliability standards at CHORD AI.',
    kicker: 'Research · Safety & Verification',
    headline: 'Observable steps and verifiable state at every layer.',
    lead: 'Reliability is not an afterthought bolted onto opaque models. Across long-horizon agent workflows, CHORD AI treats state observability, explicit context boundaries, and human verification as primary architectural invariants.',
    variant: 'editorial',
    chaptersHeading: 'Reliability Commitments',
    chaptersMeta: 'Architectural safety across context, orchestration, and dialogue',
    chapters: [
      {
        index: '01',
        title: 'Addressable & Auditable Context',
        scope:
          'Keeping memory structured and inspectable through Global Shared Context so decisions remain traceable across sessions.',
      },
      {
        index: '02',
        title: 'Observable Long-Horizon Execution',
        scope:
          'Ensuring agent plans adapt from real environment feedback while exposing clear checkpoints for human review and intervention.',
      },
      {
        index: '03',
        title: 'Bounded Autonomy & Graceful Recovery',
        scope:
          'Designing clear permission boundaries and deterministic rollback pathways when systems encounter ambiguous or unfamiliar workspaces.',
      },
    ],
    relatedLinks: [
      {
        label: 'Agent Infrastructure',
        href: '/enterprise/infrastructure',
        description: 'How reliability guarantees support enterprise operations.',
      },
      {
        label: 'WAM Orchestration',
        href: '/products/wam',
        description: 'Explore observable long-horizon task orchestration.',
      },
    ],
  },

  // ── PRODUCTS (4 nested slugs) ──────────────────────────────────────────────
  {
    sectionId: 'products',
    slug: 'thylas',
    href: '/products/thylas',
    title: 'Thylas',
    seoTitle: 'Thylas — Products',
    seoDescription:
      'Thylas is CHORD AI’s structured AI dialogue and agent work system where humans and coworkers share context and turn ambiguity into durable artifacts.',
    kicker: 'Products · AI Dialogue System',
    headline: 'Structure shapes thought in human–agent work.',
    lead: 'Thylas is our agent work system—a structured dialogue workspace where humans and AI coworkers share persistent context, verify evolving state together, and turn open-ended ambiguity into durable, reviewable artifacts.',
    motif: 'constellation',
    variant: 'editorial',
    chaptersHeading: 'System Pillars',
    chaptersMeta: 'Thylas τ · Structured AI Dialogue Workspace',
    chapters: [
      {
        index: '01',
        title: 'Shared Workspace State',
        scope:
          'Moves beyond ephemeral chat transcripts into structured, living work artifacts where every update stays legible to both humans and agents.',
      },
      {
        index: '02',
        title: 'Verified Collaborative Reasoning',
        scope:
          'Surfaces assumptions, intermediate findings, and explicit verification checkpoints before work compounds into downstream decisions.',
      },
      {
        index: '03',
        title: 'Native Integration with GSC & WAM',
        scope:
          'Draws directly from Global Shared Context for continuity across sessions while delegating complex execution threads to WAM.',
      },
    ],
    relatedLinks: [
      {
        label: 'GSC Context Infrastructure',
        href: '/products/gsc',
        description: 'Persistent, structured memory powering continuity in Thylas.',
      },
      {
        label: 'Enterprise Solutions',
        href: '/enterprise/solutions',
        description: 'Bring structured human-agent collaboration into your organization.',
      },
    ],
  },
  {
    sectionId: 'products',
    slug: 'gsc',
    href: '/products/gsc',
    title: 'GSC',
    seoTitle: 'GSC — Products',
    seoDescription:
      'Global Shared Context (GSC) is CHORD AI’s persistent context infrastructure carrying structured, addressable memory across sessions.',
    kicker: 'Products · Persistent Context Infrastructure',
    headline: 'Persistent, addressable memory without flooding the prompt.',
    lead: 'Global Shared Context carries memory like living veins—persistent, structured, and addressable—nourishing ongoing work across sessions, tools, and collaborators without dumping raw history into fragile context windows.',
    motif: 'lattice',
    variant: 'editorial',
    chaptersHeading: 'Infrastructure Architecture',
    chaptersMeta: 'GSC · Persistent Shared Context Layer',
    chapters: [
      {
        index: '01',
        title: 'Structured & Addressable Memory',
        scope:
          'Organizes facts, artifacts, and evolving purpose updates into addressable units rather than undifferentiated text streams.',
      },
      {
        index: '02',
        title: 'Cross-Session Continuity',
        scope:
          'Allows long-running research and engineering efforts to compound across days and weeks instead of resetting on every new session.',
      },
      {
        index: '03',
        title: 'Shared Human–Agent Legibility',
        scope:
          'Enables teams and multiple concurrent agents to read, refine, and verify the exact same underlying context graph.',
      },
    ],
    relatedLinks: [
      {
        label: 'Quickstart Guides',
        href: '/developers/quickstart',
        description: 'Start integrating persistent context primitives into your stack.',
      },
      {
        label: 'WAM Orchestration',
        href: '/products/wam',
        description: 'See how agents act on shared context over long horizons.',
      },
    ],
  },
  {
    sectionId: 'products',
    slug: 'wam',
    href: '/products/wam',
    title: 'WAM',
    seoTitle: 'WAM — Products',
    seoDescription:
      'WAM is CHORD AI’s agent framework and orchestration engine for long-horizon, open-ended tasks.',
    kicker: 'Products · Agent Framework & Orchestration',
    headline: 'Long-horizon orchestration that adapts from real feedback.',
    lead: 'WAM orchestrates open-ended, multi-step tasks—navigating unfamiliar workspaces, adapting plans dynamically from real environment feedback, and keeping every transition observable from start to finish.',
    motif: 'arc',
    variant: 'editorial',
    chaptersHeading: 'Orchestration Capabilities',
    chaptersMeta: 'WAM ω · Adaptive Agent Execution',
    chapters: [
      {
        index: '01',
        title: 'Feedback-Driven Plan Adaptation',
        scope:
          'Revises task graphs cleanly as real environmental observations arrive, avoiding brittle static scripts.',
      },
      {
        index: '02',
        title: 'Parallel Exploration & Convergence',
        scope:
          'Spawns independent investigative threads in parallel and merges validated outputs back into shared workspace state.',
      },
      {
        index: '03',
        title: 'Full Execution Observability',
        scope:
          'Records clear state transitions, tool traces, and decision rationale so every step can be inspected and verified.',
      },
    ],
    relatedLinks: [
      {
        label: 'API Reference',
        href: '/developers/api',
        description: 'Programmatic interfaces for orchestrating WAM workflows.',
      },
      {
        label: 'CHORD Ecosystem',
        href: '/products/ecosystem',
        description: 'Understand how Thylas, GSC, WAM, and Rym fit together.',
      },
    ],
  },
  {
    sectionId: 'products',
    slug: 'ecosystem',
    href: '/products/ecosystem',
    title: 'CHORD Ecosystem',
    seoTitle: 'CHORD Ecosystem — Products',
    seoDescription:
      'Unified product ecosystem and technical architecture spanning Rym compute operators, GSC memory, WAM orchestration, and Thylas workspaces.',
    kicker: 'Products · Unified Technical Architecture',
    headline: 'One repeating architectural grammar across every layer.',
    lead: 'From specialized compute operators and small models (Rym) to persistent context (GSC), adaptive orchestration (WAM), and structured workspaces (Thylas), the CHORD Ecosystem composes into one cohesive stack.',
    motif: 'constellation',
    variant: 'editorial',
    chaptersHeading: 'Layered Stack Composition',
    chaptersMeta: 'Silicon operators to human-agent workspaces',
    chapters: [
      {
        index: '01',
        title: 'Compute & Operator Substrate (Rym γ)',
        scope:
          'Rethinking cognitive efficiency from the ground up with specialized small models and orchestrated low-level operators.',
      },
      {
        index: '02',
        title: 'Context & Orchestration Core (GSC + WAM)',
        scope:
          'Connecting durable, addressable memory directly to observable, parallel long-horizon agent execution.',
      },
      {
        index: '03',
        title: 'Human–Agent Interface Layer (Thylas τ)',
        scope:
          'Surfacing the entire stack inside a calm, structured workspace built for compounding collaborative creation.',
      },
    ],
    relatedLinks: [
      {
        label: 'Research Areas',
        href: '/research/areas',
        description: 'Explore the underlying research behind each stack layer.',
      },
      {
        label: 'Custom Deployment',
        href: '/enterprise/deployment',
        description: 'Deploy the CHORD stack in private enterprise environments.',
      },
    ],
  },

  // ── DEVELOPERS (5 nested slugs) ────────────────────────────────────────────
  {
    sectionId: 'developers',
    slug: 'docs',
    href: '/developers/docs',
    title: 'Documentation',
    seoTitle: 'Documentation — Developers',
    seoDescription:
      'Technical documentation, conceptual guides, and architectural references for building with CHORD AI.',
    kicker: 'Developers · Technical Documentation',
    headline: 'Clear conceptual references for every layer of the stack.',
    lead: 'Comprehensive documentation covering CHORD AI’s architecture, context modeling conventions, orchestration lifecycle, and workspace patterns—structured for engineers who value precision over marketing copy.',
    motif: 'lattice',
    variant: 'editorial',
    chaptersHeading: 'Documentation Sections',
    chaptersMeta: 'Guides & architectural references',
    chapters: [
      {
        index: '01',
        title: 'Core Concepts & Mental Models',
        scope:
          'Foundational walkthroughs explaining addressable context graphs, cognitive operators, and verifiable workspace artifacts.',
      },
      {
        index: '02',
        title: 'GSC Memory Modeling Patterns',
        scope:
          'Best practices for structuring persistent context across multi-session workflows without prompt bloat.',
      },
      {
        index: '03',
        title: 'WAM Workflow & Observability Design',
        scope:
          'Patterns for composing long-horizon agent plans, handling real feedback loops, and auditing execution traces.',
      },
    ],
    relatedLinks: [
      {
        label: 'API Reference',
        href: '/developers/api',
        description: 'Inspect endpoint specifications and data schemas.',
      },
      {
        label: 'Quickstart',
        href: '/developers/quickstart',
        description: 'Follow a direct onboarding sequence into the stack.',
      },
    ],
  },
  {
    sectionId: 'developers',
    slug: 'api',
    href: '/developers/api',
    title: 'API Reference',
    seoTitle: 'API Reference — Developers',
    seoDescription:
      'API interface specifications, schemas, and programmatic endpoints for CHORD AI systems.',
    kicker: 'Developers · Interface Specifications',
    headline: 'Predictable programmatic primitives for context and agents.',
    lead: 'Structured interface documentation for interacting programmatically with persistent shared context, agent execution runs, and workspace verification hooks as CHORD AI developer APIs become publicly available.',
    variant: 'editorial',
    chaptersHeading: 'Interface Surface Areas',
    chaptersMeta: 'Programmatic contract overview',
    chapters: [
      {
        index: '01',
        title: 'Context Graph & Addressing Endpoints',
        scope:
          'Typed operations for reading, scoping, versioning, and querying persistent GSC nodes across sessions.',
      },
      {
        index: '02',
        title: 'Orchestration Run & Event Streams',
        scope:
          'Lifecycle APIs for dispatching WAM tasks, observing structured progress events, and handling verification checkpoints.',
      },
      {
        index: '03',
        title: 'Authentication, Scopes & Governance',
        scope:
          'Workspace-scoped credentials, fine-grained read/write access policies, and audit-ready request schemas.',
      },
    ],
    relatedLinks: [
      {
        label: 'Quickstart',
        href: '/developers/quickstart',
        description: 'Step-by-step setup and first integration guides.',
      },
      {
        label: 'Safety & Reliability',
        href: '/research/safety',
        description: 'Review state verification and observability invariants.',
      },
    ],
  },
  {
    sectionId: 'developers',
    slug: 'open-source',
    href: '/developers/open-source',
    title: 'GitHub',
    seoTitle: 'Open Source & GitHub — Developers',
    seoDescription:
      'Open-source repositories, reusable operators, and reference implementations published by CHORD AI.',
    kicker: 'Developers · GitHub & Open Source',
    headline: 'Open building blocks shared with the wider community.',
    lead: 'CHORD AI believes enduring infrastructure grows stronger in the open. This hub indexes our open-source focus areas, reusable operator libraries, evaluation harnesses, and community contribution pathways.',
    motif: 'constellation',
    variant: 'open-source',
    chaptersHeading: 'Open-Source Tracks',
    chaptersMeta: 'Repositories & public artifacts directory',
    chapters: [
      {
        index: '01',
        title: 'Reusable Operator Libraries',
        scope:
          'Composable low-level building blocks and reference implementations distilled from CHORD AI’s systems research.',
      },
      {
        index: '02',
        title: 'Context & Workspace Schemas',
        scope:
          'Open specifications and tooling for representing structured, addressable shared memory across agent frameworks.',
      },
      {
        index: '03',
        title: 'Benchmarks & Open Evaluation Suites',
        scope:
          'Transparent long-horizon collaboration tasks designed to evaluate real-world reliability rather than synthetic trivia.',
      },
    ],
    relatedLinks: [
      {
        label: 'Developer Community',
        href: '/developers/community',
        description: 'Join technical discussions and open working groups.',
      },
      {
        label: 'Technical Reports',
        href: '/research/reports',
        description: 'Read the accompanying architecture notes and papers.',
      },
    ],
  },
  {
    sectionId: 'developers',
    slug: 'quickstart',
    href: '/developers/quickstart',
    title: 'Quickstart',
    seoTitle: 'Quickstart — Developers',
    seoDescription:
      'Integration and onboarding guides to start building with GSC, WAM, and Thylas.',
    kicker: 'Developers · Onboarding Path',
    headline: 'From first orientation to a verifiable agent workflow.',
    lead: 'A clear, minimal sequence introducing how to model shared context, wire an observable orchestration loop, and connect human verification checkpoints inside your existing development environment.',
    variant: 'editorial',
    chaptersHeading: 'Onboarding Sequence',
    chaptersMeta: 'Three structured integration stages',
    chapters: [
      {
        index: '01',
        title: 'Environment & Access Preparation',
        scope:
          'Configure workspace credentials, verify runtime prerequisites, and understand the separation between context and execution.',
      },
      {
        index: '02',
        title: 'Define Your First Shared Context Graph',
        scope:
          'Structure durable domain knowledge and workspace artifacts in GSC so sessions begin with exact state rather than raw logs.',
      },
      {
        index: '03',
        title: 'Run an Observable WAM Workflow',
        scope:
          'Execute an adaptive multi-step task with structured checkpoints, real feedback inspection, and durable artifact output.',
      },
    ],
    relatedLinks: [
      {
        label: 'Documentation',
        href: '/developers/docs',
        description: 'Dive deeper into conceptual guides and architecture.',
      },
      {
        label: 'Contact CHORD AI',
        href: '/company/contact',
        description: 'Request early developer access or share what you are building.',
      },
    ],
  },
  {
    sectionId: 'developers',
    slug: 'community',
    href: '/developers/community',
    title: 'Community',
    seoTitle: 'Community — Developers',
    seoDescription:
      'Connect with researchers, engineers, and independent builders collaborating around CHORD AI.',
    kicker: 'Developers · Community & Dialogue',
    headline: 'Built alongside independent researchers and systems engineers.',
    lead: 'CHORD AI grows through open technical exchange—bringing together independent research threads, open-source contributors, and product builders exploring what human-agent systems can become.',
    variant: 'editorial',
    chaptersHeading: 'Ways to Participate',
    chaptersMeta: 'Open technical forums & collaborative threads',
    chapters: [
      {
        index: '01',
        title: 'Open Architecture Discussions',
        scope:
          'Long-form technical exchanges around context representation, small specialized models, and verifiable agent tooling.',
      },
      {
        index: '02',
        title: 'Independent Research & Open Competitions',
        scope:
          'Collaborating across disciplines on frontier benchmarks, open problem statements, and experimental prototypes.',
      },
      {
        index: '03',
        title: 'Contributor Guidelines & Working Groups',
        scope:
          'Direct pathways for proposing improvements, reporting edge cases, and co-authoring open specifications.',
      },
    ],
    relatedLinks: [
      {
        label: 'GitHub & Open Source',
        href: '/developers/open-source',
        description: 'Explore open repositories and reference implementations.',
      },
      {
        label: 'Contact & Collaborate',
        href: '/company/contact',
        description: 'Reach out directly with a research or engineering proposal.',
      },
    ],
  },

  // ── ENTERPRISE (5 nested slugs) ────────────────────────────────────────────
  {
    sectionId: 'enterprise',
    slug: 'solutions',
    href: '/enterprise/solutions',
    title: 'Solutions',
    seoTitle: 'Solutions — Enterprise',
    seoDescription:
      'Enterprise AI solutions from CHORD AI turning long-horizon operational workflows into verifiable human-agent collaboration.',
    kicker: 'Enterprise · Applied Solutions',
    headline: 'Durable human–agent collaboration for complex operations.',
    lead: 'Organizations rarely suffer from a lack of raw chat outputs—they need structured, repeatable work that persists across teams, respects institutional knowledge, and remains verifiable at every milestone.',
    motif: 'constellation',
    variant: 'editorial',
    chaptersHeading: 'Enterprise Solution Areas',
    chaptersMeta: 'Structured workflows across knowledge-intensive teams',
    chapters: [
      {
        index: '01',
        title: 'R&D & Engineering Acceleration',
        scope:
          'Shared workspaces where research and engineering teams maintain living architectural context and inspectable agent contributions.',
      },
      {
        index: '02',
        title: 'Long-Horizon Analysis & Synthesis',
        scope:
          'Adaptive multi-step workflows that synthesize across large document collections while preserving source provenance.',
      },
      {
        index: '03',
        title: 'Cross-Team Institutional Continuity',
        scope:
          'Turning tacit project decisions into structured shared memory so work compounds rather than fragmenting across silos.',
      },
    ],
    relatedLinks: [
      {
        label: 'Agent Infrastructure',
        href: '/enterprise/infrastructure',
        description: 'Explore the underlying enterprise context and orchestration stack.',
      },
      {
        label: 'Contact Sales',
        href: '/enterprise/contact',
        description: 'Start an architecture review with the CHORD AI team.',
      },
    ],
  },
  {
    sectionId: 'enterprise',
    slug: 'infrastructure',
    href: '/enterprise/infrastructure',
    title: 'Agent Infrastructure',
    seoTitle: 'Agent Infrastructure — Enterprise',
    seoDescription:
      'Enterprise-grade persistent context (GSC) and observable agent orchestration (WAM) designed for reliability and governance.',
    kicker: 'Enterprise · Core Infrastructure',
    headline: 'Production substrate for persistent, observable agents.',
    lead: 'CHORD AI delivers the foundational infrastructure layer enterprises require to run long-horizon agents safely—combining addressable shared memory, deterministic state checkpoints, and efficient operator compute.',
    motif: 'lattice',
    variant: 'editorial',
    chaptersHeading: 'Infrastructure Guarantees',
    chaptersMeta: 'Reliability, governance, and compute efficiency',
    chapters: [
      {
        index: '01',
        title: 'Governed Persistent Context (GSC)',
        scope:
          'Fine-grained memory scoping, lineage tracking, and explicit retention boundaries across organizational teams.',
      },
      {
        index: '02',
        title: 'Auditable Orchestration Runtime (WAM)',
        scope:
          'Full execution trace visibility, deterministic pause-and-verify gates, and graceful handling of external tool failures.',
      },
      {
        index: '03',
        title: 'Compute-Efficient Operator Execution (Rym)',
        scope:
          'Right-sizing cognitive workloads with specialized small models and orchestrated operators to control latency and cost.',
      },
    ],
    relatedLinks: [
      {
        label: 'Custom Deployment',
        href: '/enterprise/deployment',
        description: 'Private cloud and on-premise deployment architectures.',
      },
      {
        label: 'Safety & Reliability',
        href: '/research/safety',
        description: 'Read our foundational verification principles.',
      },
    ],
  },
  {
    sectionId: 'enterprise',
    slug: 'deployment',
    href: '/enterprise/deployment',
    title: 'Custom Deployment',
    seoTitle: 'Custom Deployment — Enterprise',
    seoDescription:
      'Private, on-premise, and dedicated cloud deployments of CHORD AI systems meeting strict data-residency and security requirements.',
    kicker: 'Enterprise · Private & Custom Deployment',
    headline: 'Architecture tailored to strict security and residency boundaries.',
    lead: 'For organizations operating under demanding regulatory, sovereignty, or air-gapped constraints, CHORD AI supports dedicated and private deployment topologies without compromising architectural coherence.',
    variant: 'editorial',
    chaptersHeading: 'Deployment Topologies',
    chaptersMeta: 'Isolated cloud, VPC, and on-premise options',
    chapters: [
      {
        index: '01',
        title: 'Dedicated Virtual Private Cloud',
        scope:
          'Single-tenant isolation within your preferred cloud region with private networking and customer-managed encryption keys.',
      },
      {
        index: '02',
        title: 'On-Premise & Sovereign Infrastructure',
        scope:
          'Full control over model inference, context storage, and execution logs inside customer-owned data centers.',
      },
      {
        index: '03',
        title: 'Tailored Integration & Architectural Support',
        scope:
          'Direct engineering engagement to connect CHORD primitives with internal identity providers, repositories, and data stores.',
      },
    ],
    relatedLinks: [
      {
        label: 'Contact Sales',
        href: '/enterprise/contact',
        description: 'Discuss your security and infrastructure requirements.',
      },
      {
        label: 'Partners',
        href: '/enterprise/partners',
        description: 'Explore strategic and institutional partnerships.',
      },
    ],
  },
  {
    sectionId: 'enterprise',
    slug: 'partners',
    href: '/enterprise/partners',
    title: 'Partners',
    seoTitle: 'Partners — Enterprise',
    seoDescription:
      'Strategic, institutional, and technical partnerships advancing applied research and enterprise AI adoption with CHORD AI.',
    kicker: 'Enterprise · Strategic Partnerships',
    headline: 'Co-building enduring capabilities with aligned institutions.',
    lead: 'CHORD AI collaborates with hardware pioneers, academic laboratories, and enterprise domain leaders where deep technical alignment turns ambitious research into living production systems.',
    variant: 'editorial',
    chaptersHeading: 'Partnership Models',
    chaptersMeta: 'Research, infrastructure, and domain alliances',
    chapters: [
      {
        index: '01',
        title: 'Compute & Silicon Collaboration',
        scope:
          'Joint optimization of specialized operators and small-model execution graphs across modern accelerator architectures.',
      },
      {
        index: '02',
        title: 'Institutional & Research Alliances',
        scope:
          'Multi-threaded collaborations with universities and independent laboratories tackling open scientific and systems questions.',
      },
      {
        index: '03',
        title: 'Enterprise Domain Co-Design',
        scope:
          'Partnering closely with forward-looking organizations to shape verifiable agent workspaces around high-stakes workflows.',
      },
    ],
    relatedLinks: [
      {
        label: 'Contact Sales',
        href: '/enterprise/contact',
        description: 'Initiate a partnership conversation with our team.',
      },
      {
        label: 'About CHORD AI',
        href: '/company/about',
        description: 'Learn more about our organizational philosophy.',
      },
    ],
  },
  {
    sectionId: 'enterprise',
    slug: 'contact',
    href: '/enterprise/contact',
    title: 'Contact Sales',
    seoTitle: 'Contact Sales — Enterprise',
    seoDescription:
      'Connect with CHORD AI for enterprise deployments, agent infrastructure reviews, and strategic commercial partnerships.',
    kicker: 'Enterprise · Commercial Inquiries',
    headline: 'Start an enterprise architecture conversation.',
    lead: 'Share your operational goals, deployment requirements, or partnership scope. Prepare a structured commercial brief below to align quickly with CHORD AI’s systems and enterprise team.',
    variant: 'contact-enterprise',
    chaptersHeading: 'Commercial Engagement Process',
    chaptersMeta: 'Architecture review to custom deployment',
    chapters: [
      {
        index: '01',
        title: 'Technical Scope & Architecture Review',
        scope:
          'Map your workflows, context governance requirements, and infrastructure constraints directly with systems engineers.',
      },
      {
        index: '02',
        title: 'Focused Pilot & Verification',
        scope:
          'Validate Thylas, GSC, and WAM on concrete, observable internal workflows before committing to broad rollout.',
      },
      {
        index: '03',
        title: 'Dedicated Production Deployment',
        scope:
          'Transition smoothly into private cloud or custom on-premise operation with ongoing architectural support.',
      },
    ],
    relatedLinks: [
      {
        label: 'Custom Deployment',
        href: '/enterprise/deployment',
        description: 'Review private and sovereign deployment options.',
      },
      {
        label: 'General Contact',
        href: '/company/contact',
        description: 'For research collaboration, press, or general inquiries.',
      },
    ],
  },

  // ── COMPANY (5 nested slugs) ───────────────────────────────────────────────
  {
    sectionId: 'company',
    slug: 'about',
    href: '/company/about',
    title: 'About',
    seoTitle: 'About — Company',
    seoDescription:
      'The vision, foundational principles, and organizational story of CHORD AI.',
    kicker: 'Company · Overview & Identity',
    headline:
      'Inviting people into a newer world—and building the substance to reach it.',
    lead: 'CHORD AI searches for the universal patterns that bridge computation, cognition, and human-agent design—turning ambitious frontier questions into durable research, infrastructure, and living workspaces.',
    motif: 'arc',
    variant: 'editorial',
    chaptersHeading: 'Institutional Foundations',
    chaptersMeta: 'Structured for verified company records',
    chapters: [
      {
        index: '01',
        title: 'Intellectual Commitments',
        scope:
          'Prioritizing structural clarity, verifiable engineering, and compounding work over transient benchmarks or hype cycles.',
      },
      {
        index: '02',
        title: 'Flat, Multi-Threaded Organization',
        scope:
          'Autonomous research and engineering threads explore independent paths freely until discoveries converge on shared frontiers.',
      },
      {
        index: '03',
        title: 'From Research to Living Systems',
        scope:
          'Closing the loop between foundational inquiry and production tools—Thylas, GSC, WAM, and Rym—shaped by real use.',
      },
    ],
    relatedLinks: [
      {
        label: 'Mission & Vision',
        href: '/company/mission',
        description: 'Read our long-term philosophy and multi-threaded model.',
      },
      {
        label: 'Enter the Narrative',
        href: '/narrative',
        description: 'Experience the twelve-scene interactive 3D journey.',
      },
    ],
  },
  {
    sectionId: 'company',
    slug: 'mission',
    href: '/company/mission',
    title: 'Mission & Vision',
    seoTitle: 'Mission & Vision — Company',
    seoDescription:
      'Long-term goals, organizational philosophy, and the multi-threaded architecture guiding CHORD AI.',
    kicker: 'Company · Philosophy & Organization',
    headline: 'An interconnected architecture for independent minds.',
    lead: 'Rather than a rigid hierarchy, CHORD AI is conceived as a multi-threaded, interconnected organization where research groups, engineering systems, and collaborators operate autonomously while sharing structural alignment.',
    motif: 'constellation',
    variant: 'editorial',
    chaptersHeading: 'Long-Term Principles',
    chaptersMeta: 'How independent threads converge into enduring work',
    chapters: [
      {
        index: '01',
        title: 'Compounding Work Over Resetting',
        scope:
          'Every exploration, artifact, and purpose update should lift the next cycle to a higher level of clarity and capability.',
      },
      {
        index: '02',
        title: 'Autonomous Clusters, Resonant Connections',
        scope:
          'Distinct research groups remain self-directed while exchanging operators, insights, and context across structural chords.',
      },
      {
        index: '03',
        title: 'Open Frontiers & Human Agency',
        scope:
          'Building intelligence infrastructure that amplifies human judgment, creativity, and collective problem-solving.',
      },
    ],
    relatedLinks: [
      {
        label: 'Careers',
        href: '/company/careers',
        description: 'Explore how independent builders join CHORD AI.',
      },
      {
        label: 'Research Overview',
        href: '/research',
        description: 'See how our mission translates into research directions.',
      },
    ],
  },
  {
    sectionId: 'company',
    slug: 'news',
    href: '/company/news',
    title: 'News',
    seoTitle: 'News — Company',
    seoDescription:
      'Official company announcements, research milestones, and product updates from CHORD AI.',
    kicker: 'Company · Announcements & Updates',
    headline: 'Milestones published when the work speaks for itself.',
    lead: 'Official announcements, research releases, product updates, and institutional milestones from CHORD AI are archived chronologically here—strictly grounded in published company records.',
    variant: 'editorial',
    chaptersHeading: 'Editorial Dispatches',
    chaptersMeta: 'Official announcements index · Zero fabricated headlines',
    chapters: [
      {
        index: '01',
        title: 'Research Milestones & Publications',
        scope:
          'Updates accompanying newly released technical reports, open benchmarks, and collaborative findings.',
      },
      {
        index: '02',
        title: 'Product & Ecosystem Releases',
        scope:
          'Major capability milestones across Thylas, GSC, WAM, and developer tooling.',
      },
      {
        index: '03',
        title: 'Institutional & Community Notes',
        scope:
          'Partnerships, open-source initiatives, and organizational updates from the CHORD AI team.',
      },
    ],
    relatedLinks: [
      {
        label: 'Technical Reports',
        href: '/research/reports',
        description: 'Browse our primary technical publications archive.',
      },
      {
        label: 'Contact CHORD AI',
        href: '/company/contact',
        description: 'Reach out for press or institutional inquiries.',
      },
    ],
  },
  {
    sectionId: 'company',
    slug: 'careers',
    href: '/company/careers',
    title: 'Careers',
    seoTitle: 'Careers — Company',
    seoDescription:
      'Opportunities for researchers, systems engineers, and designers joining CHORD AI.',
    kicker: 'Company · Join CHORD AI',
    headline: 'High-autonomy work for people drawn to foundational problems.',
    lead: 'We look for researchers, systems engineers, and designers who thrive in flat, multi-threaded environments—people who want to author original research, build clean systems, and turn ambitious ideas into living reality.',
    variant: 'editorial',
    chaptersHeading: 'Disciplines & Tracks',
    chaptersMeta: 'Open pathways across research, systems, and design',
    chapters: [
      {
        index: '01',
        title: 'Foundational & Applied Research',
        scope:
          'Investigating persistent context structures, cognitive operators, small specialized models, and human-agent reasoning.',
      },
      {
        index: '02',
        title: 'Systems, Compute & Infrastructure Engineering',
        scope:
          'Building low-latency operator runtimes, verifiable orchestration engines, and resilient shared context infrastructure.',
      },
      {
        index: '03',
        title: 'Product & Interaction Design',
        scope:
          'Crafting calm, high-clarity workspaces where complex agent state becomes intuitive and verifiable for human collaborators.',
      },
    ],
    relatedLinks: [
      {
        label: 'Mission & Vision',
        href: '/company/mission',
        description: 'Read how independent teams operate across CHORD AI.',
      },
      {
        label: 'Contact & Introduce Yourself',
        href: '/company/contact',
        description: 'Share your work, papers, or engineering portfolio with us.',
      },
    ],
  },
  {
    sectionId: 'company',
    slug: 'contact',
    href: '/company/contact',
    title: 'Contact',
    seoTitle: 'Contact — Company',
    seoDescription:
      'Reach CHORD AI for research collaborations, independent labs, open roles, and general inquiries.',
    kicker: 'Company · Open Entry Point',
    headline: 'Work alongside CHORD AI.',
    lead: 'CHORD AI welcomes dialogue with researchers, systems engineers, independent research groups, and institutions exploring foundational questions in intelligence, context, and human-agent systems.',
    variant: 'contact-company',
    chaptersHeading: 'Direct Channels',
    chaptersMeta: 'Research, institutional, and general dialogue',
    chapters: [
      {
        index: '01',
        title: 'Research & Academic Dialogue',
        scope:
          'Connect with our research threads regarding joint inquiry, open competitions, or technical reports.',
      },
      {
        index: '02',
        title: 'Independent Builders & Open Source',
        scope:
          'Share prototypes, operator ideas, or feedback on CHORD developer interfaces.',
      },
      {
        index: '03',
        title: 'Enterprise & Commercial Inquiries',
        scope:
          'For private deployments or enterprise partnerships, visit our dedicated Enterprise Contact Sales desk.',
      },
    ],
    relatedLinks: [
      {
        label: 'Enterprise Contact Sales',
        href: '/enterprise/contact',
        description: 'Dedicated entry point for commercial and private deployments.',
      },
      {
        label: 'About CHORD AI',
        href: '/company/about',
        description: 'Read CHORD AI’s institutional overview and principles.',
      },
    ],
  },
] as const;

export function getSubrouteEntry(
  sectionId: TopbarSectionId,
  slug: string
): SubrouteEntry | undefined {
  return SUBROUTE_CATALOG.find(
    (entry) => entry.sectionId === sectionId && entry.slug === slug
  );
}

export function getSectionSlugs(sectionId: TopbarSectionId): string[] {
  return SUBROUTE_CATALOG.filter((entry) => entry.sectionId === sectionId).map(
    (entry) => entry.slug
  );
}

export function getAllCanonicalSubrouteHrefs(): string[] {
  return ['/research', ...SUBROUTE_CATALOG.map((entry) => entry.href)];
}
