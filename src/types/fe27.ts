

export interface AboutInfo {
  title: string;
  subtitle: string;
  description: string;
  theme: string;
  objectives: string[];
  highlights: {
    title: string;
    description: string;
  }[];
  eventInfo: {
    label: string;
    value: string;
  }[];
}

export interface Sponsor {
    id: number;
    name: string;
    logo: string;
    website?: string;
}



export interface RundownItem {
    id: number;
    startTime: string;
    endTime: string;
    activity: string;
    description: string;
    location?: string;
}



export interface Merchandise {
    id: number;
    name: string;
    price: number;
    image: string;
    description: string;
    formUrl?: string;
    whatsappUrl?: string;
    available: boolean;
}




export type CampusCategory =
    | "NEGERI"
    | "SWASTA"
    | "KEDINASAN"
    | "LUAR NEGERI";

export type CampusStatus =
    | "OFFLINE"
    | "ONLINE";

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

    // Cluster yang relevan dengan jurusan kampus.
    clusters: Cluster[];

    // Link informasi resmi kampus (opsional).
    website?: string;
}




export type Cluster =
    | "TECH"
    | "HEALTH"
    | "BIZ"
    | "SOC"
    | "ART"
    | "SCIENCE"
    | "RELIGION"
    | "VOCATIONAL";




export type QuizOptionId =
    | "A"
    | "B"
    | "C"
    | "D";

export interface QuizOption {
    id: QuizOptionId;
    text: string;

    // Bobot jawaban untuk masing-masing cluster.
    weights: Partial<Record<Cluster, number>>;
}

export interface QuizQuestion {
    id: number;
    question: string;
    options: QuizOption[];
}




export interface QuizAnswer {
    questionId: number;
    selectedOption: QuizOptionId;
}




export type ClusterScores = Record<Cluster, number>;

export type ClusterPercentages = Record<Cluster, number>;

export interface QuizResult {
    scores: ClusterScores;
    percentages: ClusterPercentages;
    dominantCluster: Cluster;
    recommendedUniversities: University[];
}
