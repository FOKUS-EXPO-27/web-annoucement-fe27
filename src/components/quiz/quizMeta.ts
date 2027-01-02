import type { Cluster } from "../../types/fe27";

export interface ClusterMeta {
  code: Cluster;
  label: string;
  color: string;
  textColor: string;
}

export const CLUSTER_META: Record<Cluster, ClusterMeta> = {
  TECH: {
    code: "TECH",
    label: "Teknologi & Teknik",
    color: "#7c98f8",
    textColor: "#000000",
  },
  HEALTH: {
    code: "HEALTH",
    label: "Kesehatan & Medis",
    color: "#28c24e",
    textColor: "#000000",
  },
  BIZ: {
    code: "BIZ",
    label: "Bisnis & Ekonomi",
    color: "#f5cb43",
    textColor: "#000000",
  },
  SOC: {
    code: "SOC",
    label: "Sosial & Edukasi",
    color: "#d86c70",
    textColor: "#ffffff",
  },
  ART: {
    code: "ART",
    label: "Seni & Kreatif",
    color: "#f4b48e",
    textColor: "#000000",
  },
  SCIENCE: {
    code: "SCIENCE",
    label: "Pure & Natural Sciences",
    color: "#8bc5a5",
    textColor: "#000000",
  },
  RELIGION: {
    code: "RELIGION",
    label: "Religi & Filosofi",
    color: "#e07b7b",
    textColor: "#000000",
  },
  VOCATIONAL: {
    code: "VOCATIONAL",
    label: "Vokasi & Pendidikan Terapan",
    color: "#e9a65a",
    textColor: "#000000",
  },
};

export const CLUSTER_LIST: Cluster[] = ["TECH", "HEALTH", "BIZ", "SOC", "ART", "SCIENCE", "RELIGION"];

export function getClusterMeta(legacyCluster: string): ClusterMeta {
  if (legacyCluster in CLUSTER_META) {
    return CLUSTER_META[legacyCluster as Cluster];
  }
  return CLUSTER_META.TECH;
}
