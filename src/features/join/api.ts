import { publicHttp, type PublicHeaders } from '@/api/http'
import type {
  JoinBasicsRequest,
  JoinCapacityRequest,
  JoinCatalogResponse,
  JoinConfigResponse,
  JoinDistrictsResponse,
  JoinOpenResponse,
  JoinPriceRow,
  JoinRegistrationResponse,
  JoinSessionResponse,
  JoinStatusResponse,
  ProviderJoinDocumentType,
} from '@/api/types'

const base = '/api/public/join'

/** The header that carries the device's resume token (PROVIDER-JOIN-PROVIDER-PLATFORM-PROMPT §2). */
export const TOKEN_HEADER = 'X-Join-Token'

/** The status page's own token (note 101): separate from the resume token and the invite code. */
export const STATUS_HEADER = 'X-Join-Status'

const withToken = (token: string | null): PublicHeaders | undefined => (token ? { [TOKEN_HEADER]: token } : undefined)
const withStatus = (token: string): PublicHeaders => ({ [STATUS_HEADER]: token })

function paperForm(type: ProviderJoinDocumentType, file: File, documentNumber?: string | null) {
  const form = new FormData()
  form.append('type', type)
  if (documentNumber) form.append('documentNumber', documentNumber)
  form.append('file', file)
  return form
}

/**
 * `PublicJoinController`: no account, no `Authorization`. The code only opens the page; everything after step 1 goes
 * with the random token the server gave this device. Limits per IP: open and confirm-phone 10 a minute, uploads 10,
 * the rest 60 (`TooManyRequests`), plus per-code and per-request limits (`JoinTooManyAttempts`).
 */
export const joinApi = {
  config: (signal?: AbortSignal) => publicHttp.get<JoinConfigResponse>(`${base}/config`, signal),
  catalog: (signal?: AbortSignal) => publicHttp.get<JoinCatalogResponse>(`${base}/catalog`, signal),
  districts: (signal?: AbortSignal) => publicHttp.get<JoinDistrictsResponse>(`${base}/districts`, signal),

  open: (code: string | null, token: string | null) => publicHttp.post<JoinOpenResponse>(`${base}/open`, { code }, withToken(token)),
  confirmPhone: (code: string, phone: string) => publicHttp.post<JoinSessionResponse>(`${base}/confirm-phone`, { code, phone }),
  start: (body: JoinBasicsRequest) => publicHttp.post<JoinSessionResponse>(`${base}/start`, body),

  me: (token: string) => publicHttp.get<JoinRegistrationResponse>(`${base}/me`, undefined, withToken(token)),
  saveBasics: (token: string, body: JoinBasicsRequest) => publicHttp.put<JoinRegistrationResponse>(`${base}/me/basics`, body, withToken(token)),
  saveServices: (token: string, serviceIds: string[]) =>
    publicHttp.put<JoinRegistrationResponse>(`${base}/me/services`, { serviceIds }, withToken(token)),
  saveDistricts: (token: string, districts: string[]) =>
    publicHttp.put<JoinRegistrationResponse>(`${base}/me/districts`, { districts }, withToken(token)),
  saveCapacity: (token: string, body: JoinCapacityRequest) =>
    publicHttp.put<JoinRegistrationResponse>(`${base}/me/capacity`, body, withToken(token)),
  /** Step 5 (optional): up to three usual prices; `[]` = «تخطّي». */
  savePrices: (token: string, prices: JoinPriceRow[]) =>
    publicHttp.put<JoinRegistrationResponse>(`${base}/me/prices`, { prices }, withToken(token)),
  uploadDocument: (token: string, type: ProviderJoinDocumentType, file: File, documentNumber?: string | null) =>
    publicHttp.upload<JoinRegistrationResponse>(`${base}/me/documents`, paperForm(type, file, documentNumber), withToken(token)),
  removeDocument: (token: string, id: string) => publicHttp.delete<JoinRegistrationResponse>(`${base}/me/documents/${id}`, withToken(token)),
  finish: (token: string, documentsLater: boolean) =>
    publicHttp.post<JoinRegistrationResponse>(`${base}/me/finish`, { documentsLater }, withToken(token)),
  /** A new status-page link (`statusToken`); the old one stops working. */
  statusLink: (token: string) => publicHttp.post<JoinRegistrationResponse>(`${base}/me/status-link`, {}, withToken(token)),

  /** The status page (note 101), by its own token alone. */
  status: (statusToken: string, signal?: AbortSignal) => publicHttp.get<JoinStatusResponse>(`${base}/status`, signal, withStatus(statusToken)),
  /** Adds a paper of a kind not sent yet; never replaces or shows one. */
  uploadFromStatus: (statusToken: string, type: ProviderJoinDocumentType, file: File, documentNumber?: string | null) =>
    publicHttp.upload<JoinStatusResponse>(`${base}/status/documents`, paperForm(type, file, documentNumber), withStatus(statusToken)),
}

export const joinKeys = {
  config: ['publicJoin', 'config'] as const,
  catalog: ['publicJoin', 'catalog'] as const,
  districts: ['publicJoin', 'districts'] as const,
  status: (statusToken: string) => ['publicJoin', 'status', statusToken] as const,
}
