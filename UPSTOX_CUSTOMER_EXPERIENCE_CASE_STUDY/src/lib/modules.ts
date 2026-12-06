export type Mod = { path: string; num: string; title: string; short: string };

export const MODULES: Mod[] = [
  { path: '/', num: '00', title: 'Overview', short: 'Start here' },
  { path: '/discovery', num: '01', title: 'Product Thinking & Problem Discovery', short: 'Discovery' },
  { path: '/research', num: '02', title: 'Customer Research Plan', short: 'Research plan' },
  { path: '/competitors', num: '03', title: 'Competitor Analysis', short: 'Competitors' },
  { path: '/personas', num: '04', title: 'Personas', short: 'Personas' },
  { path: '/journey', num: '05', title: 'Customer Journey Map', short: 'Journey map' },
  { path: '/prd', num: '06', title: 'Product Requirements Document', short: 'PRD' },
  { path: '/prototype', num: '07', title: 'UX Design & Interactive Prototype', short: 'Prototype demo' },
  { path: '/data', num: '08', title: 'Synthetic Data & Analysis (Python + SQL)', short: 'Data & analysis' },
  { path: '/metrics', num: '09', title: 'Metrics & Experimentation', short: 'Metrics & A/B' },
  { path: '/roadmap', num: '10', title: 'Prioritisation & Roadmap', short: 'Roadmap' },
  { path: '/feasibility', num: '11', title: 'Technical Feasibility', short: 'Feasibility' },
  { path: '/ai', num: '12', title: 'AI-Assisted Opportunities', short: 'AI opportunities' },
  { path: '/presentation', num: '13', title: 'Recommendation & Presentation', short: 'Presentation' },
];
