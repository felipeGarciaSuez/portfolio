import type { Localized } from "@/lib/i18n";

/**
 * Lo que hago hoy en Adhoc: automatizar procesos con agentes de IA. Abre la
 * sección «Sobre mí» y alimenta el mapa de automatización.
 *
 * Se escribe solo con lo que consta (tareas, PRs, la memoria del frente).
 * Nada de clientes, nada de números internos de la empresa, y nada de
 * métricas que no se midieron: no hay dato de cuántas personas usan las
 * skills ni de cuánto tiempo ahorran, así que no se inventa.
 */

export type NowBuild = {
  id: string;
  title: Localized;
  /** Para qué área de la empresa. */
  area: Localized;
  body: Localized;
};

export type NowPrinciple = {
  title: Localized;
  body: Localized;
};

export type MapNode = { title: Localized; sub: Localized };

/**
 * Mapa conceptual: de dónde saca contexto el agente, cómo sabe hacer las
 * cosas, qué control hay antes de que algo salga, qué procesos resuelve y
 * cómo mejora. Los textos son cortos a propósito: el SVG tiene ancho fijo.
 */
export const automationMap = {
  eyebrow: {
    es: "Automatización con IA · lo que construyo hoy",
    en: "AI automation · what I build today",
  } satisfies Localized,
  title: {
    es: "Cómo automatizo un proceso con un agente",
    en: "How I automate a process with an agent",
  } satisfies Localized,
  lede: {
    es: "Un agente que trabaja sobre los sistemas reales de la empresa, aprende de skills versionadas, no entrega nada sin control y mejora con cada falla.",
    en: "An agent that works on the company's real systems, learns from versioned skills, ships nothing unchecked, and improves with every failure.",
  } satisfies Localized,
  usedFrom: { es: "Se usa desde", en: "Used from" } satisfies Localized,
  interfaces: ["Tuqui Chat", "Tuqui Work", "MCP · Claude Code"],
  contextLabel: { es: "Contexto real", en: "Real context" } satisfies Localized,
  sources: [
    {
      title: { es: "Odoo · ERP de Adhoc", en: "Odoo · Adhoc's ERP" },
      sub: { es: "proyectos, tickets y ventas", en: "projects, tickets, sales" },
    },
    {
      title: { es: "Bases de clientes", en: "Customer databases" },
      sub: { es: "test, train y producción", en: "test, train, production" },
    },
    {
      title: { es: "Google Workspace", en: "Google Workspace" },
      sub: { es: "Drive, Docs, Gmail y Meet", en: "Drive, Docs, Gmail, Meet" },
    },
    {
      title: { es: "Slack", en: "Slack" },
      sub: { es: "lo que habla el equipo", en: "team conversations" },
    },
    {
      title: { es: "GitHub", en: "GitHub" },
      sub: { es: "PRs, issues y docs", en: "PRs, issues and docs" },
    },
  ] satisfies MapNode[],
  agentLabel: { es: "Agente de IA", en: "AI agent" } satisfies Localized,
  agentName: "Tuqui",
  agentSub: {
    es: "la plataforma de agentes de Adhoc",
    en: "Adhoc's agent platform",
  } satisfies Localized,
  skillTree: [
    { file: "SKILL.md", note: { es: "el procedimiento", en: "the procedure" } },
    { file: "references/", note: { es: "el detalle", en: "the detail" } },
    { file: "scripts/", note: { es: "lo que se ejecuta", en: "what runs" } },
    { file: "evals/", note: { es: "casos de prueba", en: "test cases" } },
  ],
  skillChips: [
    { es: "maestras", en: "master" },
    { es: "+ última milla por área", en: "+ last mile per team" },
  ] satisfies Localized[],
  gate: { es: "Aprobación humana", en: "Human approval" } satisfies Localized,
  outputsLabel: {
    es: "Procesos automatizados",
    en: "Automated processes",
  } satisfies Localized,
  outputs: [
    {
      title: { es: "QA con video y veredicto", en: "QA with video and verdict" },
      sub: { es: "QA · I+D", en: "QA · R&D" },
    },
    {
      title: { es: "Reuniones asistidas en vivo", en: "Live-assisted meetings" },
      sub: { es: "Comercial", en: "Sales" },
    },
    {
      title: { es: "Plan de implementación Odoo", en: "Odoo implementation plan" },
      sub: { es: "Consultoría", en: "Consulting" },
    },
    {
      title: { es: "Demos sobre bases reales", en: "Demos on real databases" },
      sub: { es: "Comercial · Consultoría", en: "Sales · Consulting" },
    },
  ] satisfies MapNode[],
  loopLabel: { es: "Ciclo de mejora", en: "Improvement loop" } satisfies Localized,
  loopOut: { es: "algo falla", en: "something breaks" } satisfies Localized,
  loopIn: { es: "la skill mejora", en: "the skill improves" } satisfies Localized,
  loop: [
    {
      title: { es: "Dolor de un área", en: "A team's pain" },
      sub: { es: "algo falla o se repite", en: "it fails or repeats" },
    },
    {
      title: { es: "Spec y cambio", en: "Spec and change" },
      sub: { es: "en una rama propia", en: "on its own branch" },
    },
    {
      title: { es: "Eval antes de mezclar", en: "Eval before merge" },
      sub: { es: "con una copia de la skill", en: "on a copy of the skill" },
    },
    {
      title: { es: "PR versionado", en: "Versioned PR" },
      sub: { es: "merge y publicación", en: "merged and published" },
    },
  ] satisfies MapNode[],
};

export const now = {
  company: "Adhoc",
  focus: {
    es: "Servicio al cliente con agentes de IA",
    en: "AI-agent customer service",
  } satisfies Localized,

  lede: {
    es: "Automatizo procesos de empresa con agentes de IA: le enseño a un agente a hacer de punta a punta un trabajo que hoy hace una persona, y me aseguro de que lo haga bien.",
    en: "I automate business processes with AI agents: I teach an agent to do, end to end, a job a person does today — and make sure it does it right.",
  } satisfies Localized,

  intro: {
    es: "En Adhoc, partner oficial de Odoo, trabajo en el frente que diseña cómo la empresa atiende a sus clientes con agentes en todo el ciclo: vender, implementar, dar soporte y acompañar después de la puesta en marcha. Los agentes corren sobre Tuqui, la plataforma de agentes de Adhoc, y trabajan sobre los sistemas reales: el Odoo de la empresa y las bases de los clientes, Google Workspace y Slack.",
    en: "At Adhoc, an official Odoo partner, I work on the team designing how the company serves its customers with agents across the whole cycle: selling, implementing, supporting and following up after go-live. The agents run on Tuqui, Adhoc's agent platform, and work against real systems: the company's Odoo and its customers' databases, Google Workspace and Slack.",
  } satisfies Localized,

  platform: {
    es: "Tuqui se usa como chat, como espacio de trabajo con agente y como servidor MCP, así que el mismo agente se puede usar también desde Claude Code. Lo que sabe hacer lo aprende de skills: procedimientos versionados que le explican un trabajo paso a paso.",
    en: "Tuqui works as a chat, as an agent workspace and as an MCP server, so the same agent can also be driven from Claude Code. What it knows how to do it learns from skills: versioned procedures that walk it through a job step by step.",
  } satisfies Localized,

  buildsTitle: {
    es: "Procesos que automaticé",
    en: "Processes I've automated",
  } satisfies Localized,

  builds: [
    {
      id: "qa",
      title: {
        es: "Probar un cambio antes de que llegue al cliente",
        en: "Testing a change before it reaches the customer",
      },
      area: { es: "QA · I+D", en: "QA · R&D" },
      body: {
        es: "El agente lee el ticket, el pull request y la documentación, propone qué probar, recorre la pantalla en un entorno de prueba, lo graba en video narrado y devuelve un veredicto con una tabla de antes y después. Valida desde la pantalla del cliente, revisa el PDF impreso cuando el cambio toca reportes y no aprueba con casos pendientes. Soy el responsable de esta skill.",
        en: "The agent reads the ticket, the pull request and the docs, proposes what to test, walks through the screens in a test environment, records a narrated video and returns a verdict with a before-and-after table. It validates from the customer's screen, checks the printed PDF when the change touches reports, and won't approve with cases still open. I own this skill.",
      },
    },
    {
      id: "meetings",
      title: {
        es: "Preparar, acompañar y cerrar una reunión",
        en: "Preparing, assisting and wrapping up a meeting",
      },
      area: { es: "Comercial · Consultoría", en: "Sales · Consulting" },
      body: {
        es: "Una sola skill para antes, durante y después. En vivo responde desde un panel dentro de Google Meet —una extensión de navegador en la que trabajé y que el equipo comercial probó—, usando las notas de Gemini. Al cerrar, espera esas notas antes de procesar lo que cuenta la persona, para no trabajar sobre un recuerdo incompleto.",
        en: "One skill for before, during and after. Live, it answers from a panel inside Google Meet — a browser extension I worked on that the sales team trialled — using Gemini's notes. When wrapping up, it waits for those notes before processing what the person says, so it doesn't work from a partial memory.",
      },
    },
    {
      id: "implement",
      title: {
        es: "Del dolor del cliente a un plan de implementación",
        en: "From a customer's pain to an implementation plan",
      },
      area: { es: "Consultoría", en: "Consulting" },
      body: {
        es: "El agente arma el plan de configuración de Odoo a partir de lo que el cliente necesita. Lo que está en la base real del cliente le gana al guion, los módulos que no estaban previstos piden su propia aprobación, y el plan no muestra un estado que no se haya leído de la base.",
        en: "The agent builds the Odoo configuration plan from what the customer needs. What's in the customer's real database beats the script, modules nobody planned for need their own sign-off, and the plan never shows a status it didn't read from the database.",
      },
    },
    {
      id: "demos",
      title: {
        es: "Demos y comparaciones sobre bases reales",
        en: "Demos and comparisons on real databases",
      },
      area: { es: "Comercial · Consultoría", en: "Sales · Consulting" },
      body: {
        es: "Crear la base de demo desde una oportunidad comercial, con datos de ejemplo o a medida, y comparar con datos si algo ya se había probado en la base de prueba antes de tocar la productiva.",
        en: "Spinning up the demo database from a sales opportunity, with sample or tailored data, and checking against the data whether something was already tried in the test database before touching production.",
      },
    },
  ] satisfies NowBuild[],

  methodTitle: {
    es: "Cómo me aseguro de que lo haga bien",
    en: "How I make sure it does it right",
  } satisfies Localized,

  method: [
    {
      title: { es: "Skills como código", en: "Skills as code" },
      body: {
        es: "Cada skill es una carpeta versionada, con su procedimiento, sus referencias y sus casos de prueba. Tiene dueño, número de versión y pasa por pull request como cualquier otro cambio.",
        en: "Each skill is a versioned folder with its procedure, references and test cases. It has an owner and a version number, and goes through a pull request like any other change.",
      },
    },
    {
      title: { es: "Se componen, no se repiten", en: "Composed, not duplicated" },
      body: {
        es: "La de QA no sabe entrar a una base, navegar Odoo ni grabar video: delega en las skills que hacen eso. Pocas skills maestras que cubren la mayoría de los casos, y una última milla por área. Las que se pisan se juntan.",
        en: "The QA skill doesn't know how to open a database, navigate Odoo or record video: it delegates to the skills that do. A few master skills covering most cases, plus a last mile per team. Overlapping skills get merged.",
      },
    },
    {
      title: { es: "Evals antes de mezclar", en: "Evals before merging" },
      body: {
        es: "Se mide la respuesta del agente, no el camino que siguió. Pruebo cada cambio con una copia de la skill y sus casos antes de mezclarlo. Cuando un cambio entró sin probar y falló, propuse la regla: ninguna skill se mezcla sin evidencia de que el problema se resolvió.",
        en: "What gets measured is the agent's answer, not the path it took. I test every change against a copy of the skill and its cases before merging. When a change went in untested and broke, I proposed the rule: no skill gets merged without evidence the problem is solved.",
      },
    },
    {
      title: { es: "Una persona aprueba lo que sale", en: "A person approves what goes out" },
      body: {
        es: "El agente prepara los mensajes para otras personas, pero salen solo cuando alguien aprueba el texto exacto. Automatizar el trabajo no es automatizar la responsabilidad.",
        en: "The agent drafts messages to other people, but they only go out once someone approves the exact text. Automating the work isn't automating the accountability.",
      },
    },
  ] satisfies NowPrinciple[],

  /** Cifras que constan en los registros; todas aproximadas a propósito. */
  figures: [
    {
      value: "~35",
      label: {
        es: "PRs de skills, evals y documentación desde septiembre de 2026",
        en: "PRs on skills, evals and docs since September 2026",
      },
    },
    {
      value: "~10",
      label: {
        es: "skills como autor o responsable, casi todas compartidas",
        en: "skills as author or owner, most of them shared",
      },
    },
    {
      value: "4",
      label: {
        es: "áreas: Comercial, Consultoría, QA y Customer Success",
        en: "teams: Sales, Consulting, QA and Customer Success",
      },
    },
  ] satisfies { value: string; label: Localized }[],

  odoo: {
    es: "En paralelo sigo con desarrollo Odoo: unos 50 PRs desde julio, sobre todo migraciones a Odoo 20 de contabilidad, pagos, cheques, valuación de stock en moneda e importación de extractos bancarios, y PRs enviados a odoo/odoo y a OCA.",
    en: "Alongside that I keep doing Odoo development: around 50 PRs since July, mostly Odoo 20 migrations for accounting, payments, cheques, multi-currency stock valuation and bank statement import, plus PRs sent to odoo/odoo and OCA.",
  } satisfies Localized,

  stack: [
    "MCP",
    "Claude Code",
    "Agent Skills",
    "Evals",
    "Odoo 18–20",
    "Python",
    "Google Workspace",
    "Gemini",
    "GitHub",
  ],
};
