
import type {
    Cluster,
    ClusterScores,
    ClusterPercentages,
    QuizAnswer,
    QuizQuestion,
    University,
    QuizResult
} from "../types/fe27";


/* =========================================
   CLUSTER LIST
========================================= */

const CLUSTERS: Cluster[] = [
    "TECH",
    "HEALTH",
    "BIZ",
    "SOC",
    "ART"
];


/* =========================================
   1. INITIALIZE SCORE
========================================= */

function initializeScores(): ClusterScores {

    return {
        TECH: 0,
        HEALTH: 0,
        BIZ: 0,
        SOC: 0,
        ART: 0
    };
}


/* =========================================
   2. CALCULATE SCORES
========================================= */

export function calculateScores(
    answers: QuizAnswer[],
    questions: QuizQuestion[]
): ClusterScores {

    const scores = initializeScores();

    for (const answer of answers) {

        const question = questions.find(
            q => q.id === answer.questionId
        );

        if (!question) {
            throw new Error(
                `Question ${answer.questionId} not found`
            );
        }

        const option = question.options.find(
            opt => opt.id === answer.selectedOption
        );

        if (!option) {
            throw new Error(
                `Option ${answer.selectedOption} not found`
            );
        }

        for (const cluster of CLUSTERS) {

            scores[cluster] +=
                option.weights[cluster] ?? 0;
        }
    }

    return scores;
}


/* =========================================
   3. CALCULATE PERCENTAGES
========================================= */

export function calculatePercentages(
    scores: ClusterScores
): ClusterPercentages {

    const totalScore = CLUSTERS.reduce(
        (total, cluster) => total + scores[cluster],
        0
    );

    const percentages = initializeScores();

    if (totalScore === 0) {
        return percentages;
    }

    for (const cluster of CLUSTERS) {

        percentages[cluster] =
            Math.round(
                (scores[cluster] / totalScore) * 100
            );
    }

    return percentages;
}


/* =========================================
   4. GET DOMINANT CLUSTER
========================================= */

export function getDominantCluster(
    scores: ClusterScores
): Cluster {

    const maxScore = Math.max(
        ...CLUSTERS.map(
            cluster => scores[cluster]
        )
    );

    if (maxScore <= 0) {
        throw new Error(
            "Cannot determine cluster from empty scores"
        );
    }

    // Jika skor seri, urutan cluster menjadi
    // aturan pemecah seri yang deterministik.
    return CLUSTERS.find(
        cluster => scores[cluster] === maxScore
    )!;
}


/* =========================================
   5. RECOMMEND UNIVERSITIES
========================================= */

export function recommendUniversities(
    campuses: University[],
    dominantCluster: Cluster
): University[] {

    return campuses.filter(campus =>
        campus.clusters.includes(dominantCluster)
    );
}


/* =========================================
   6. CALCULATE COMPLETE RESULT
========================================= */

export function calculateQuizResult(
    answers: QuizAnswer[],
    questions: QuizQuestion[],
    campuses: University[]
): QuizResult {

    // Pastikan semua pertanyaan sudah dijawab.
    if (answers.length !== questions.length) {
        throw new Error(
            "All quiz questions must be answered"
        );
    }

    // Pastikan tidak ada pertanyaan yang dijawab dua kali.
    const answeredIds = new Set(
        answers.map(answer => answer.questionId)
    );

    if (answeredIds.size !== questions.length) {
        throw new Error(
            "Duplicate or incomplete answers detected"
        );
    }

    // Hitung skor.
    const scores = calculateScores(
        answers,
        questions
    );

    // Hitung persentase.
    const percentages = calculatePercentages(
        scores
    );

    // Tentukan cluster dominan.
    const dominantCluster = getDominantCluster(
        scores
    );

    // Cari universitas yang relevan.
    const recommendedUniversities =
        recommendUniversities(
            campuses,
            dominantCluster
        );

    return {
        scores,
        percentages,
        dominantCluster,
        recommendedUniversities
    };
}


/* =========================================
   7. GENERATE SHARE TEXT
========================================= */

export function generateShareText(
    result: QuizResult
): string {

    const clusterNames: Record<Cluster, string> = {
        TECH: "Technology",
        HEALTH: "Health",
        BIZ: "Business",
        SOC: "Social",
        ART: "Arts & Creativity"
    };

    const campusNames =
        result.recommendedUniversities
            .map(campus => campus.name)
            .join(", ");

    return [
        "HASIL TEMUKAN JURUSANMU",
        "",
        `Cluster: ${clusterNames[result.dominantCluster]}`,
        `Skor: ${result.scores[result.dominantCluster]}`,
        "",
        "Rekomendasi Universitas:",
        campusNames || "Belum ada universitas yang cocok.",
        "",
        "Discover your future with Expo FE 27!"
    ].join("\n");
}
