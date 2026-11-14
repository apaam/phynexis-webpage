/** Shapes of the JSON files under src/data/generated/. */

export type Channel = 'stable' | 'beta' | 'dev' | 'maintenance';

export type ItemStatus =
  | 'planned'
  | 'wip'
  | 'beta'
  | 'stable'
  | 'deprecated';

export type Severity = 'minor' | 'major' | 'blocker';

export interface ProductVersion {
  display: string;
  tag: string | null;
  date: string | null;
  source: 'status' | 'tag' | 'none';
}

export interface Milestone {
  name: string;
  name_zh?: string;
  status: ItemStatus;
  target?: string;
}

export interface Feature {
  name: string;
  name_zh?: string;
  status: ItemStatus;
  docs?: string;
}

export interface KnownIssue {
  summary: string;
  summary_zh?: string;
  severity?: Severity;
  since?: string;
}

export interface ProductLinks {
  docs: string;
  download?: string;
  release_notes?: string;
}

export interface ProductStatus {
  id: string;
  label: string;
  label_zh?: string;
  order: number;
  channel: Channel;
  summary: string;
  summary_zh?: string;
  version: ProductVersion;
  platforms: string[];
  milestone?: Milestone;
  features: Feature[];
  known_issues: KnownIssue[];
  links: ProductLinks;
  updated: string;
  sync: {
    ok: boolean;
    last_success: string;
  };
  source?: {
    ref: string;
    revision: string;
    private: boolean;
  };
}

export interface StatusData {
  schema_version: number;
  generated_at: string;
  products: ProductStatus[];
}

export interface ReleaseSection {
  features?: string[];
  fixes?: string[];
  performance?: string[];
}

export interface Release {
  version: string;
  tag: string | null;
  date: string | null;
  sections: ReleaseSection;
  sections_zh?: ReleaseSection;
}

export interface ProductReleases {
  label: string;
  mode: 'auto' | 'curated';
  releases: Release[];
  in_progress: ReleaseSection | null;
}

export interface ReleasesData {
  schema_version: number;
  generated_at: string;
  products: Record<string, ProductReleases>;
}

export interface SkillChecks {
  triggers: boolean;
  install: boolean;
  discovery: boolean;
  examples: boolean;
  troubleshooting: boolean;
  docs: boolean;
  feedback: boolean;
}

export interface SkillEntry {
  product: string;
  product_label: string;
  skill_product: string;
  skill: string;
  version: string;
  install_as: string;
  digest: string;
  description: string;
  triggers: number;
  references: number;
  checks: SkillChecks;
  passed: number;
  total: number;
  docs: string;
  source: string;
  updated: string;
}

export interface SkillsData {
  schema_version: number;
  generated_at: string;
  skills: SkillEntry[];
}
