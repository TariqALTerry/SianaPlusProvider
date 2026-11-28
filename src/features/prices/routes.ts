import type { RouteObject } from 'react-router'
import type { RouteAccess } from '@/app/nav'

/** «أسعاري» (PROVIDER-PRICES-PROVIDER-PLATFORM-PROMPT): the owner's and supervisors' prices, once Approved/Trial. */
const handle: RouteAccess = { full: true }

export const pricesRoutes: RouteObject[] = [
  { path: 'prices', handle, lazy: () => import('./PricesPage').then((m) => ({ Component: m.PricesPage })) },
]
