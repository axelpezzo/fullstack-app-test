export const DIRECTUS_URL =
  import.meta.env.VITE_DIRECTUS_URL ?? 'http://localhost:8055';

export enum ViewerState {
  Error = 'error',
  Empty = 'empty',
  Loading = 'loading',
  Ready = 'ready',
}
