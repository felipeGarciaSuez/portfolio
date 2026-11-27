import type { Localized } from "@/lib/i18n";

/**
 * Lo que hago hoy en Adhoc: automatizar procesos con agentes de IA. Abre la
 * sección «Sobre mí» y alimenta el mapa de automatización.
 *
 * Reglas de este archivo:
 * - Solo lo que consta (tareas, PRs, la memoria del frente). Nada de
 *   clientes ni de datos internos de la empresa.
 * - No se nombra la plataforma de agentes de Adhoc: es un producto de la
 *   empresa, no mío. Se describe lo que hago con ella.
 * - Sin cifras de volumen (PRs, cantidad de skills): no dicen nada de qué
 *   hago ni de cómo puedo aportar, que es lo que importa.
 */

export type NowBuild = {
  id: string;
  title: Localized;
  /** Para qué área de la empresa. */
  area: Localized;
  body: Localized;
};

export type NowItem = {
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
    es: "Un agente que trabaja sobre los sistemas reales de la empresa, aprende cada proceso de una skill versionada, no entrega nada sin control y mejora con cada falla.",
    en: "An agent that works on the company's real systems, learns each process from a versioned skill, ships nothing unchecked, and improves with every failure.",
  } satisfies Localized,
  usedFrom: { es: "Se usa desde", en: "Used from" } satisfies Localized,
  interfaces: [
    { es: "Chat web", en: "Web chat" },
    { es: "Espacio de trabajo", en: "Agent workspace" },
    { es: "MCP · Claude Code", en: "MCP · Claude Code" },
  ] satisfies Localized[],
  contextLabel: { es: "Contexto real", en: "Real context" } satisfies Localized,
  sources: [
    {
      title: { es: "ERP · Odoo", en: "ERP · Odoo" },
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
  agentLabel: { es: "El núcleo", en: "The core" } satisfies Localized,
  agentName: { es: "Agente de IA", en: "AI agent" } satisfies Localized,
  agentSub: {
    es: "aprende cada proceso de una skill",
    en: "learns each process from a skill",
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
  lede: {
    es: "Automatizo procesos de empresa con agentes de IA: le enseño a un agente a hacer de punta a punta un trabajo que hoy hace una persona, y me aseguro de que lo haga bien.",
    en: "I automate business processes with AI agents: I teach an agent to do, end to end, a job a person does today — and make sure it does it right.",
  } satisfies Localized,

  intro: {
    es: "Trabajo en Adhoc, partner oficial de Odoo, en el equipo que lleva agentes de IA a todo el ciclo de atención al cliente: vender, implementar, dar soporte y acompañar después de la puesta en marcha. Los agentes no viven en una demo: trabajan sobre los sistemas reales de la empresa —el ERP, las bases de los clientes, Google Workspace, Slack y GitHub— y los usan Comercial, Consultoría, QA y Customer Success.",
    en: "I work at Adhoc, an official Odoo partner, on the team bringing AI agents to the whole customer cycle: selling, implementing, supporting and following up after go-live. The agents don't live in a demo: they work on the company's real systems — the ERP, customer databases, Google Workspace, Slack and GitHub — and they're used by Sales, Consulting, QA and Customer Success.",
  } satisfies Localized,

  how: {
    es: "Mi trabajo es convertir un proceso en algo que un agente pueda hacer bien: lo escribo como una skill —un procedimiento versionado, con sus referencias, sus scripts y sus casos de prueba—, lo conecto a los sistemas que necesita, en buena parte por MCP, y lo pruebo antes de que llegue a nadie.",
    en: "My job is turning a process into something an agent can do well: I write it as a skill — a versioned procedure with its references, scripts and test cases — wire it to the systems it needs, largely over MCP, and test it before it reaches anyone.",
  } satisfies Localized,

  dayTitle: { es: "Mi día a día", en: "My day to day" } satisfies Localized,

  day: [
    {
      title: { es: "Encontrar el proceso", en: "Find the process" },
      body: {
        es: "Arranco por un dolor concreto de un área: una tarea que alguien hace a mano todos los días, o un agente que falla, se repite o no cubre un caso.",
        en: "I start from a concrete pain in a team: a task someone does by hand every day, or an agent that fails, repeats itself or misses a case.",
      },
    },
    {
      title: { es: "Escribir qué tiene que cambiar", en: "Write down what has to change" },
      body: {
        es: "Antes de tocar nada dejo por escrito qué duele y qué tiene que pasar después. Eso define cómo voy a saber que quedó resuelto.",
        en: "Before touching anything I write down what hurts and what should happen instead. That defines how I'll know it's solved.",
      },
    },
    {
      title: { es: "Enseñarle el proceso al agente", en: "Teach the agent the process" },
      body: {
        es: "Escribo o mejoro la skill en una rama propia: el paso a paso, el detalle que necesita y lo que tiene que ejecutar. Si ya existe una que resuelve una parte, la reutilizo.",
        en: "I write or improve the skill on its own branch: the steps, the detail it needs and what it has to run. If one already solves part of it, I reuse it.",
      },
    },
    {
      title: { es: "Probarlo con casos reales", en: "Test it on real cases" },
      body: {
        es: "Corro los evals con una copia de la skill y miro la respuesta del agente, no el camino que siguió. Si no resuelve el problema, no se publica.",
        en: "I run the evals against a copy of the skill and look at the agent's answer, not the path it took. If it doesn't solve the problem, it doesn't ship.",
      },
    },
    {
      title: { es: "Publicarlo y explicarlo", en: "Ship it and explain it" },
      body: {
        es: "Pull request con el motivo del cambio y una versión nueva. Si cambia cómo se usa, actualizo el manual para las personas del área.",
        en: "A pull request with the reason for the change and a new version. If the way it's used changes, I update the manual for the people on that team.",
      },
    },
    {
      title: { es: "Seguir en el código de Odoo", en: "Stay in Odoo's code" },
      body: {
        es: "En paralelo desarrollo y migro módulos de Odoo, sobre todo contabilidad y pagos. Conocer el sistema por dentro es lo que hace que el agente lo use bien.",
        en: "Alongside that I build and migrate Odoo modules, mostly accounting and payments. Knowing the system from the inside is what makes the agent use it well.",
      },
    },
  ] satisfies NowItem[],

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
        es: "El agente lee el ticket, el pull request y la documentación, propone qué probar, recorre la pantalla en un entorno de prueba, lo graba en video narrado y devuelve un veredicto con una tabla de antes y después. Valida desde la pantalla del cliente, revisa el PDF impreso cuando el cambio toca reportes y no aprueba con casos pendientes.",
        en: "The agent reads the ticket, the pull request and the docs, proposes what to test, walks through the screens in a test environment, records a narrated video and returns a verdict with a before-and-after table. It validates from the customer's screen, checks the printed PDF when the change touches reports, and won't approve with cases still open.",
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
        es: "Un mismo proceso para antes, durante y después. En vivo responde desde un panel dentro de Google Meet —una extensión de navegador en la que trabajé— usando las notas de Gemini. Al cerrar, espera esas notas antes de procesar lo que cuenta la persona, para no trabajar sobre un recuerdo incompleto.",
        en: "One process for before, during and after. Live, it answers from a panel inside Google Meet — a browser extension I worked on — using Gemini's notes. When wrapping up, it waits for those notes before processing what the person says, so it doesn't work from a partial memory.",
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

  offerTitle: {
    es: "Cómo puedo ayudar a tu empresa",
    en: "How I can help your company",
  } satisfies Localized,

  offerLede: {
    es: "Si estás buscando automatizar procesos con IA, esto es lo que llevo a la mesa.",
    en: "If you're looking to automate processes with AI, this is what I bring to the table.",
  } satisfies Localized,

  offer: [
    {
      title: { es: "Elegir bien qué automatizar", en: "Picking the right thing to automate" },
      body: {
        es: "Mapeo el proceso con quien lo hace todos los días y empiezo por lo que más se repite y menos criterio pide. No todo conviene dárselo a un agente, y decirlo a tiempo ahorra meses.",
        en: "I map the process with the person who does it every day and start where there's the most repetition and the least judgment involved. Not everything should go to an agent, and saying so early saves months.",
      },
    },
    {
      title: { es: "Conectarlo a tus sistemas reales", en: "Wiring it to your real systems" },
      body: {
        es: "ERP, bases de datos, Google Workspace, Slack, GitHub, por MCP o por API. Vengo del backend y de Odoo: sé cómo se modela el dato y dónde se rompe una integración.",
        en: "ERP, databases, Google Workspace, Slack, GitHub, over MCP or APIs. I come from backend and Odoo work: I know how the data is modelled and where an integration breaks.",
      },
    },
    {
      title: { es: "Procesos que se mantienen como software", en: "Processes maintained like software" },
      body: {
        es: "Cada proceso queda escrito, versionado, con dueño, revisión y casos de prueba. Se puede auditar, mejorar y revertir, y no depende de que una persona se acuerde de cómo era.",
        en: "Every process ends up written down, versioned, with an owner, review and test cases. It can be audited, improved and rolled back, and it doesn't depend on someone remembering how it went.",
      },
    },
    {
      title: { es: "Calidad que se mide", en: "Quality you can measure" },
      body: {
        es: "Evals antes de publicar cada cambio, y una persona que aprueba lo que sale hacia un cliente. Automatizar sin control es mover el error de lugar.",
        en: "Evals before every change ships, and a person approving whatever goes out to a customer. Automating without checks just moves the error somewhere else.",
      },
    },
    {
      title: { es: "Pensado para quien lo usa", en: "Built for the people who use it" },
      body: {
        es: "Diseño cada proceso con el área que lo va a usar: Comercial, Consultoría, QA o soporte. Un agente que nadie adopta no automatiza nada.",
        en: "I design each process with the team that will use it: Sales, Consulting, QA or support. An agent nobody adopts automates nothing.",
      },
    },
  ] satisfies NowItem[],

  offerCta: { es: "Hablemos", en: "Let's talk" } satisfies Localized,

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
