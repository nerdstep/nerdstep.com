import medina from '@nerdstep/medina/config/oxfmtrc.json' with { type: 'json' }

// Medina's formatting, which the apps use. The route tree is written by TanStack Router.
export default { ...medina, ignorePatterns: ['src/routeTree.gen.ts'] }
