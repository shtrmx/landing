import type { ComponentType } from 'react';
import {
  ArrowsClockwiseIcon,
  ArrowsLeftRightIcon,
  BugIcon,
  CloudArrowUpIcon,
  CloudIcon,
  CodeIcon,
  CompassIcon,
  CpuIcon,
  CubeIcon,
  DatabaseIcon,
  DiamondIcon,
  EnvelopeSimpleIcon,
  FlowArrowIcon,
  FlowerIcon,
  GitBranchIcon,
  HardDrivesIcon,
  KeyIcon,
  LightningIcon,
  PlugsConnectedIcon,
  PulseIcon,
  ShareNetworkIcon,
  ShieldCheckIcon,
  SquaresFourIcon,
  StackSimpleIcon,
  SwatchesIcon,
  TableIcon,
  TrayIcon,
  TreeStructureIcon,
  TriangleIcon,
  WindIcon,
  type IconProps,
} from '@phosphor-icons/react';

const TECH_ICON_MAP: Record<string, ComponentType<IconProps>> = {
  // Back
  FastAPI: LightningIcon,
  SQLAlchemy: TableIcon,
  aioboto3: CloudArrowUpIcon,
  Redis: StackSimpleIcon,
  JWT: KeyIcon,
  JWKS: ShieldCheckIcon,

  // Infra
  PostgreSQL: DatabaseIcon,
  'AWS S3': CloudIcon,
  SeaweedFS: HardDrivesIcon,
  Mailpit: TrayIcon,
  Sentry: BugIcon,
  RustTrack: PulseIcon,
  Mailserver: EnvelopeSimpleIcon,
  Nginx: ShareNetworkIcon,

  // DevOps
  Docker: CubeIcon,
  'GitHub Actions': GitBranchIcon,
  'CI/CD': ArrowsClockwiseIcon,

  // Front
  Vue: TriangleIcon,
  Nuxt: DiamondIcon,
  'Tailwind CSS': WindIcon,
  Shadcn: SquaresFourIcon,
  'Reka UI': SwatchesIcon,
  DaisyUI: FlowerIcon,
  TypeScript: CodeIcon,
  Axios: ArrowsLeftRightIcon,
  'Vue Flow': FlowArrowIcon,
  'Driver.js': CompassIcon,

  // LLM Tools
  'LLM Tooling': CpuIcon,
  'API Integrations': PlugsConnectedIcon,
  Workflows: TreeStructureIcon,
};

interface TechIconProps {
  name: string;
  className?: string;
}

/**
 * Renders a dedicated monochrome Phosphor icon for each individual technology.
 */
export function TechIcon({ name, className = 'w-[15px] h-[15px]' }: TechIconProps) {
  const Icon = TECH_ICON_MAP[name] ?? CodeIcon;
  return (
    <Icon
      weight="regular"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    />
  );
}
