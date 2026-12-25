import type { University } from '../types/fe27';
import type { Major } from './FindMyMajor';

/** Bentuk minimal satu item dari `top3` hasil getResult(). */
interface RankedMajor {
  major: Major;
  match: number;
}

export interface CampusRecommendation {
  campus: University;
  matchedMajors: string[];
}

const normalize = (text: string) => text.trim().toLowerCase();

/** Kampus yang punya minimal satu jurusan dari Top 3. */
export function recommendUniversities(
  campuses: University[],
  top3: RankedMajor[],
): CampusRecommendation[] {
  return campuses
    .map((campus) => {
      const offered = new Set(campus.majors.map(normalize));
      const matched = top3.filter(
        ({ major }) =>
          offered.has(normalize(major.name)) ||
          offered.has(normalize(major.nameEn)),
      );
      return {
        campus,
        matchedMajors: matched.map(({ major }) => major.name),
        // Jurusan dengan kecocokan lebih tinggi diberi bobot lebih besar.
        score: matched.reduce((sum, item) => sum + item.match, 0),
      };
    })
    .filter((item) => item.matchedMajors.length > 0)
    .sort((a, b) => b.score - a.score || a.campus.name.localeCompare(b.campus.name))
    .map(({ campus, matchedMajors }) => ({ campus, matchedMajors }));
}

/** Teks hasil kuis untuk disalin atau dibagikan. */
export function generateShareText(
  top3: RankedMajor[],
  recommendations: CampusRecommendation[] = [],
  maxCampuses = 3,
): string {
  const lines = [
    'HASIL FIND MY MAJOR',
    '',
    'Top 3 jurusanku:',
    ...top3.map((item, i) => `${i + 1}. ${item.major.name} (${item.match}%)`),
  ];

  if (recommendations.length > 0) {
    lines.push(
      '',
      'Kampus yang bisa dicek:',
      ...recommendations.slice(0, maxCampuses).map(({ campus }) => `- ${campus.name}`),
    );
  }

  lines.push('', 'Discover your future with Expo FE 27!');
  return lines.join('\n');
}