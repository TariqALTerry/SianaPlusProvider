import { http } from '@/api/http'
import { qk } from '@/api/keys'
import type {
  AdjustProviderPricesRequest,
  AdjustProviderPricesResponse,
  ListParams,
  ProviderPriceImportResponse,
  ProviderPriceListRequest,
  ProviderPriceListResponse,
  ProviderPriceOptionsResponse,
  SaveProviderPricesRequest,
  SaveProviderPricesResponse,
} from '@/api/types'

const base = '/api/provider/prices'

export type PriceListParams = ListParams<ProviderPriceListRequest>

/**
 * `ProviderPricesController` (PROVIDER-PRICES-PROVIDER-PLATFORM-PROMPT §1): the organization's own price per service and area
 * of its coverage, for the platform's market study. Owner and supervisors. Any price above zero is accepted.
 */
export const pricesApi = {
  options: (signal?: AbortSignal) => http.get<ProviderPriceOptionsResponse>(`${base}/options`, undefined, signal),
  list: (params: PriceListParams, signal?: AbortSignal) => http.get<ProviderPriceListResponse>(base, params, signal),
  /** Up to 2000 lines; `price: null` clears one. `ProviderPriceServiceNotAllowed`, `ProviderPriceAreaNotCovered`, `ProviderPriceInvalid`. */
  save: (body: SaveProviderPricesRequest) => http.put<SaveProviderPricesResponse>(base, body),
  /** −90 … +500, not 0, on the prices already given. `ProviderPriceAdjustInvalid`. */
  adjust: (body: AdjustProviderPricesRequest) => http.post<AdjustProviderPricesResponse>(`${base}/adjust`, body),
  /** Every line as a file to fill in and upload back. */
  exportFile: (format: 'xlsx' | 'csv') => http.blob(`${base}/export`, { format }, { timeout: 60_000 }),
  /** The export's shape; wrong rows are listed by number and skipped. `ProviderPriceFileInvalid`, `ProviderPriceFileTooLarge`. */
  importFile: (file: File) => http.upload<ProviderPriceImportResponse>(`${base}/import`, file),
}

export const pricesKeys = {
  all: qk.prices,
  options: () => [...qk.prices, 'options'] as const,
  list: (params: PriceListParams) => [...qk.prices, 'list', params] as const,
}
