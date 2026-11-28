export type ContentCategory = "Writing" | "Talks" | "Projects" | "Courses";

export interface PortfolioEntry {
  slug: string;
  category: ContentCategory;
  emoji: string;
  title: string;
  description: string;
  date?: string; // ISO, e.g. "2026-09-20"
  externalUrl?: string;
  platform?: string;
  tags?: string[];
  event?: string;
  provider?: string;
  draft?: boolean;
  body?: string[];
}

export const projects: PortfolioEntry[] = [
  {
    slug: "orvyng",
    category: "Projects",
    emoji: "🛠️",
    title: "ORVYNG",
    description:
      "An AI-powered financial intelligence and budget optimization product.",
    platform: "Web",
    tags: ["AI", "Financial intelligence", "Budget optimization"],
  },
  {
    slug: "deep-agent",
    category: "Projects",
    emoji: "🛠️",
    title: "Deep-Agent",
    description: "An AI agent system developed with LangChain and LangGraph.",
    platform: "SDK",
    tags: ["LangChain", "LangGraph"],
  },
  {
    slug: "sl-disaster-predictor",
    category: "Projects",
    emoji: "🛠️",
    title: "SL Disaster Predictor",
    description: "A machine learning-based system for flood prediction.",
    platform: "ML",
    tags: ["Machine learning", "Flood prediction"],
  },
  {
    slug: "exportready",
    category: "Projects",
    emoji: "🛠️",
    title: "ExportReady",
    description: "Project details coming soon.",
    platform: "Details TBD",
    tags: [],
  },
];

export const posts: PortfolioEntry[] = [
  {
    slug: "how-llms-work",
    category: "Writing",
    emoji: "📝",
    title: "How LLMs Work",
    description:
      "A plain-English tour of tokens, attention, and next-word prediction.",
    date: "2026-11-28",
    body: [
      "A large language model (LLM) does one thing: it predicts the next piece of text. Give it \"The capital of France is\" and it assigns a probability to every possible continuation. \"Paris\" gets a very high one. Everything else, from chatting to coding, comes from doing this prediction over and over.",
      "Step 1: Tokens. Models don't read letters or whole words. Text is split into tokens, which are common chunks like \"un\", \"believ\", and \"able\". Each token maps to an ID number. A typical model knows tens of thousands of these tokens, and every sentence you write becomes a list of IDs.",
      "Step 2: Embeddings. Each token ID is turned into a long list of numbers called an embedding. Tokens with similar meanings end up with similar numbers, so \"cat\" sits near \"kitten\" and far from \"carburetor\". This is how the model gets a sense of meaning from raw numbers.",
      "Step 3: Attention. This is the key idea behind the transformer architecture. For every token, the model looks at all the other tokens in the context and decides which ones matter most. In \"The trophy didn't fit in the suitcase because it was too big\", attention helps the model link \"it\" to \"trophy\" instead of \"suitcase\". Models stack dozens of these attention layers, each refining the understanding a little more.",
      "Step 4: Predicting the next token. After the final layer, the model produces a probability for every token in its vocabulary. It picks one, usually with a bit of randomness controlled by a setting called temperature, adds it to the text, and repeats. A reply is just this loop running until it decides to stop.",
      "Training is how it learns. The model reads huge amounts of text, guesses the next token, and gets scored on how wrong it was. Billions of tiny adjustments to its parameters, called weights, slowly make the guesses better. This stage is called pretraining. After that, fine-tuning and human feedback teach the model to follow instructions and be helpful instead of just continuing text.",
      "What LLMs are not: they aren't databases, and they don't look facts up unless you give them tools to do so. They can sound confident and still be wrong, because they are optimized to produce plausible text. That's why techniques like retrieval (RAG) and tool use matter: they ground the model in real data.",
      "The short version: text becomes tokens, tokens become numbers, attention connects the numbers, and the model predicts one token at a time. Simple parts, repeated at massive scale, give surprisingly capable behavior.",
    ],
  },
];

export const talks: PortfolioEntry[] = [
  {
    slug: "first-talk",
    category: "Talks",
    emoji: "🎤",
    title: "Your first talk",
    description: "Draft placeholder — add an event and talk details when ready.",
    draft: true,
  },
];

export const courses: PortfolioEntry[] = [
  {
    slug: "first-course",
    category: "Courses",
    emoji: "🎓",
    title: "Your first course",
    description: "Draft placeholder — add a course and provider when ready.",
    draft: true,
  },
];

export const allEntries = [...posts, ...talks, ...projects, ...courses];
export const publishedEntries = allEntries.filter((entry) => !entry.draft);

const categoryRoutes: Record<ContentCategory, string> = {
  Writing: "posts",
  Talks: "talks",
  Projects: "projects",
  Courses: "courses",
};

const categoryAnchors: Partial<Record<ContentCategory, string>> = {
  Talks: "talk",
  Projects: "project",
  Courses: "course",
};

export function toFeedItem(entry: PortfolioEntry) {
  const route = categoryRoutes[entry.category];
  const href =
    entry.externalUrl ??
    (entry.category === "Writing"
      ? `/${route}/${entry.slug}`
      : `/${route}#${categoryAnchors[entry.category]}-${entry.slug}`);
  const source = entry.externalUrl
    ? entry.externalUrl.replace(/^https?:\/\/(www\.)?/, "").split("/")[0]
    : "Sasanka";

  return { ...entry, href, source };
}
