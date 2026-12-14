// The facts the chat may use. Everything here is public portfolio material;
// the MCP tools below are the only source the model is told to trust.

export const PROFILE = {
  name: 'Karmin',
  headline: 'Vibe Coder — AI Content, Web & App Builder',
  location: 'Subang, West Java, Indonesia',
  availability: 'Open to remote work worldwide, any hours',
  english: 'Reads and hears English well, replies in basic English, actively learning',
  portfolio: 'https://karminporto.cv',
  github: 'https://github.com/Huaminyo',
  summary:
    'Self-taught builder working with AI agents since the AI boom and in crypto since 2019. ' +
    'Builds web apps, AI content pipelines and automation, runs his own agents with cron schedules, ' +
    'API routing and VPS infrastructure.',
};

export const PROJECTS = [
  {
    name: 'Confession Link',
    kind: 'web app',
    stack: ['Next.js', 'Vercel'],
    url: 'https://confession-link-murex.vercel.app',
    about:
      'Anonymous confession and Q&A link app. Takes a premium feature of similar apps, ' +
      'the hint about who sent a message, and makes it free, with no login.',
  },
  {
    name: 'Verdict',
    kind: 'web3 app',
    stack: ['Solidity', 'BSC', 'React'],
    url: 'https://karminporto.cv',
    about:
      'YES/NO prediction market on BNB Smart Chain with parimutuel pools and a 2% fee. ' +
      'Contract and frontend built end to end, payout flow verified.',
  },
  {
    name: 'Sisi Andai',
    kind: 'AI content',
    stack: ['Blender', 'Remotion', 'Edge TTS'],
    url: 'https://karminporto.cv',
    about:
      'YouTube Shorts channel of fully AI-animated what-if stories: script, 3D scenes, ' +
      'voice and captions produced with an AI pipeline.',
  },
  {
    name: 'AgentPass',
    kind: 'web3 app',
    stack: ['Solidity', 'BSC', 'Next.js'],
    url: 'https://karminporto.cv',
    about: 'NFT collection on BSC mainnet with a minting website and holder claim flow.',
  },
  {
    name: 'Ask Karmin',
    kind: 'AI app',
    stack: ['AI Connect', 'MCP', 'Vercel'],
    url: 'https://github.com/Huaminyo/ask-karmin',
    about:
      'This page. A portfolio chat that answers on the visitor\u2019s own AI account through ' +
      'TensorPass AI Connect, reading Karmin\u2019s projects and skills from an MCP server. ' +
      'The site holds no provider key and pays nothing per answer.',
  },
];

export const SKILLS = [
  { area: 'ai', items: ['AI agent operation', 'prompt design', 'API key and quota routing', 'model routing', 'cron automation'] },
  { area: 'web', items: ['Next.js', 'React', 'TypeScript', 'Vercel deployment', 'responsive UI'] },
  { area: 'web3', items: ['Solidity', 'BSC', 'wallet integration', 'NFT minting', 'prediction markets'] },
  { area: 'content', items: ['AI video pipelines', 'Blender', 'Remotion', 'text-to-speech', 'captions'] },
  { area: 'ops', items: ['Linux VPS', 'SSH', 'scheduled jobs', 'bug bounty reports'] },
];

export function searchProjects(query) {
  const q = typeof query === 'string' ? query.trim().toLowerCase() : '';
  if (!q) return PROJECTS;
  return PROJECTS.filter((p) =>
    [p.name, p.kind, p.about, ...p.stack].join(' ').toLowerCase().includes(q),
  );
}

export function listSkills(area) {
  const a = typeof area === 'string' ? area.trim().toLowerCase() : '';
  if (!a) return SKILLS;
  return SKILLS.filter((s) => s.area === a);
}

export const TOOLS = [
  {
    name: 'get_profile',
    description: 'Who Karmin is: headline, location, availability, English level, portfolio and GitHub links.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
  },
  {
    name: 'search_projects',
    description: 'Search Karmin\u2019s projects by keyword, kind or stack. Leave query out to list every project.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'A keyword such as web3, video or Next.js. Leave it out for all projects.' },
      },
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: 'list_skills',
    description: 'List Karmin\u2019s skills, optionally for one area: ai, web, web3, content or ops.',
    inputSchema: {
      type: 'object',
      properties: {
        area: { type: 'string', enum: ['ai', 'web', 'web3', 'content', 'ops'], description: 'Leave it out for every area.' },
      },
    },
    annotations: { readOnlyHint: true },
  },
];

export function callTool(name, args = {}) {
  if (name === 'get_profile') return PROFILE;
  if (name === 'search_projects') return { projects: searchProjects(args.query) };
  if (name === 'list_skills') return { skills: listSkills(args.area) };
  return null;
}
