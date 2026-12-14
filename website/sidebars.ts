import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

/** Destination sections; only reviewed pages with content are rendered in navigation. */
const sectionMap = [
  'Project Overview', 'Architecture', 'System Guides', 'Execution Walkthroughs',
  'API Reference', 'Code Reference', 'Security', 'Setup and Operations', 'Design Decisions',
] as const;

const sidebars: SidebarsConfig = {documentation: [
  {type: 'category', label: sectionMap[0], collapsed: false, items: ['index', 'overview/capabilities', 'overview/repository']},
  {type: 'category', label: sectionMap[1], collapsed: false, items: [
    'architecture/index', 'architecture/stacks', 'architecture/environments', 'architecture/request-boundaries',
    'architecture/storage', 'architecture/data-pipeline', 'architecture/model-and-tools',
  ]},
  {type: 'category', label: sectionMap[2], collapsed: false, items: [
    'guides/infrastructure',
    {type: 'category', label: 'Authentication', collapsed: false,
      link: {type: 'doc', id: 'guides/authentication'},
      items: ['guides/authentication/google-login', 'guides/authentication/google-linking']},
    {type: 'category', label: 'Frontend', collapsed: false,
      link: {type: 'doc', id: 'guides/frontend'},
      items: ['guides/frontend/account-isolation', 'guides/frontend/chat-history', 'guides/frontend/rendering']},
    {type: 'category', label: 'Orchestrator', collapsed: false,
      link: {type: 'doc', id: 'guides/orchestrator'},
      items: ['guides/orchestrator/request-streaming', 'guides/orchestrator/agent-loop',
        'guides/orchestrator/persistence-context', 'guides/orchestrator/private-responses', 'guides/orchestrator/retry-stop']},
    {type: 'category', label: 'Investigation Tools', collapsed: false,
      items: ['guides/investigation/query-tool', 'guides/investigation/playbooks']},
    {type: 'category', label: 'Glue', collapsed: false,
      link: {type: 'doc', id: 'guides/glue'}, items: ['guides/glue/source-formats']},
    'guides/developer-scripts',
    {type: 'category', label: 'Evaluation', collapsed: false,
      link: {type: 'doc', id: 'guides/evaluation'}, items: ['guides/evaluation/evidence-judgment']},
  ]},
  {type: 'category', label: sectionMap[3], collapsed: false, items: ['walkthroughs/password-session', 'walkthroughs/google-return', 'walkthroughs/account-switch', 'walkthroughs/chat-turn', 'walkthroughs/query', 'walkthroughs/playbook-retrieval', 'walkthroughs/retry', 'walkthroughs/stop', 'walkthroughs/normalization', 'walkthroughs/evaluation']},
  {type: 'category', label: sectionMap[4], collapsed: false, link: {type: 'doc', id: 'api/index'}, items: ['api/authentication-sessions', 'api/account-registration-recovery', 'api/google-login-linking', 'api/chat-streaming', 'api/conversations-messages', 'api/retry-cancellation', 'api/health']},
  {type: 'category', label: sectionMap[5], collapsed: false, link: {type: 'doc', id: 'reference/index'}, items: [
    {type: 'category', label: 'Infrastructure', collapsed: false,
      link: {type: 'doc', id: 'reference/infrastructure/index'}, items: ['reference/infrastructure/application',
        {type: 'category', label: 'Tools', collapsed: false, items: ['reference/infrastructure/tools/playbook-validator', 'reference/infrastructure/tools/policy-validator']},
        {type: 'category', label: 'Foundation', collapsed: false, items: ['reference/infrastructure/foundation/stack', 'reference/infrastructure/foundation/policies']},
        {type: 'category', label: 'Data', collapsed: false, items: ['reference/infrastructure/data/stack', 'reference/infrastructure/data/glue']},
        {type: 'category', label: 'AI', collapsed: false, items: ['reference/infrastructure/ai/stack', 'reference/infrastructure/ai/query-tool', 'reference/infrastructure/ai/orchestrator', 'reference/infrastructure/ai/rag-tool', 'reference/infrastructure/ai/query-contract']},
          {type: 'category', label: 'Frontend', collapsed: false, items: ['reference/infrastructure/frontend/stack', 'reference/infrastructure/frontend/hosting', 'reference/infrastructure/frontend/api', 'reference/infrastructure/frontend/auth', 'reference/infrastructure/frontend/chat', 'reference/infrastructure/frontend/origin-access', 'reference/infrastructure/frontend/history', 'reference/infrastructure/frontend/google']}] },
    {type: 'doc', id: 'reference/lambda/ai/chat-orchestrator/orchestrator', label: 'Lambda Orchestrator'},
    {type: 'category', label: 'Contracts and Types', collapsed: false,
      link: {type: 'doc', id: 'reference/contracts/index'}, items: []},
  ]},
]};
export default sidebars;
