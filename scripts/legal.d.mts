export const LEGAL_PAGES: { slug: string; nav: string }[];
export const LEGAL_PATHS: string[];
export function buildLegalHtml(
  config: object,
): { slug: string; html: string }[];
export function build404Html(config: object): string;
