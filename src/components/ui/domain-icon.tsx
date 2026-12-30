import {
  Activity,
  Building2,
  Cloud,
  Cpu,
  Database,
  DatabaseBackup,
  Factory,
  FlaskConical,
  Headset,
  HeartPulse,
  Landmark,
  Layers,
  Network,
  Shield,
  ShieldCheck,
  Terminal,
  Workflow,
  type LucideProps,
} from "lucide-react";
import type { ServiceItem } from "@/data/homepage";

export function ServiceIcon({
  name,
  className,
  strokeWidth = 1.75,
}: {
  name: ServiceItem["icon"];
} & Pick<LucideProps, "className" | "strokeWidth">) {
  const props = { className, strokeWidth };
  switch (name) {
    case "shield":
      return <Shield {...props} />;
    case "terminal":
      return <Terminal {...props} />;
    case "cloud":
      return <Cloud {...props} />;
    case "container":
      return <Layers {...props} />;
    case "cpu":
      return <Cpu {...props} />;
    case "database-backup":
      return <DatabaseBackup {...props} />;
    case "network":
      return <Network {...props} />;
    case "database":
      return <Database {...props} />;
    case "activity":
      return <Activity {...props} />;
    case "workflow":
      return <Workflow {...props} />;
    case "headset":
      return <Headset {...props} />;
  }
}

export function IndustryIcon({
  name,
  className,
  strokeWidth = 1.75,
}: {
  name:
    | "flask"
    | "landmark"
    | "building"
    | "factory"
    | "shield-check"
    | "heart-pulse";
} & Pick<LucideProps, "className" | "strokeWidth">) {
  const props = { className, strokeWidth };
  switch (name) {
    case "flask":
      return <FlaskConical {...props} />;
    case "landmark":
      return <Landmark {...props} />;
    case "building":
      return <Building2 {...props} />;
    case "factory":
      return <Factory {...props} />;
    case "shield-check":
      return <ShieldCheck {...props} />;
    case "heart-pulse":
      return <HeartPulse {...props} />;
  }
}
