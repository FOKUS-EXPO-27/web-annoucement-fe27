export type CampusCategory =
    | "NEGERI"
    | "SWASTA"
    | "KEDINASAN"
    | "LUAR NEGERI";

export type CampusStatus =
    | "OFFLINE"
    | "ONLINE";

export type Cluster =
    | "TECH"
    | "HEALTH"
    | "BIZ"
    | "SOC"
    | "ART";

export interface University {
    id: number;
    name: string;
    category: CampusCategory;
    status: CampusStatus;
    location: string;
    logo: string;
    booth?: number;
    description: string;
    majors: string[];
}