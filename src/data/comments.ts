export interface GiscusConfig {
  /** GitHub repository in "owner/repo" format, e.g. "nilumsachithya/nilumpedia". */
  repo: string;
  /** Repository ID from https://giscus.app/ */
  repoId: string;
  /** GitHub Discussions category name, e.g. "General" or "Announcements". */
  category: string;
  /** Discussion category ID from https://giscus.app/ */
  categoryId: string;
}

export const GISCUS_CONFIG: GiscusConfig = {
  repo: 'nilum2002/Nilums-Pedia',
  repoId: 'R_kgDOT_88Og',
  category: 'General',
  categoryId: 'DIC_kwDOT_88Os4DOilt',
};

export const isGiscusConfigured = Boolean(
  GISCUS_CONFIG.repo && GISCUS_CONFIG.repoId && GISCUS_CONFIG.categoryId
);
