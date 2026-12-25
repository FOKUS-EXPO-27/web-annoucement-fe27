
import type {
    University,
    CampusCategory,
    CampusStatus
} from "../types/fe27";


/* =========================================
   CAMPUS FILTER CONFIGURATION
========================================= */

export interface CampusFilter {
    keyword?: string;
    category?: CampusCategory | "ALL";
    status?: CampusStatus | "ALL";
}


/* =========================================
   1. SEARCH CAMPUS
   Search nama universitas dan jurusan.
========================================= */

export function searchCampus(
    campuses: University[],
    keyword: string
): University[] {

    const query = keyword.trim().toLowerCase();

    if (!query) {
        return campuses;
    }

    return campuses.filter(campus => {

        const matchName =
            campus.name.toLowerCase().includes(query);

        const matchMajor =
            campus.majors.some(major =>
                major.toLowerCase().includes(query)
            );

        const matchLocation =
            campus.location.toLowerCase().includes(query);

        return (
            matchName ||
            matchMajor ||
            matchLocation
        );
    });
}


/* =========================================
   2. FILTER BY CATEGORY
========================================= */

export function filterByCategory(
    campuses: University[],
    category: CampusCategory | "ALL"
): University[] {

    if (category === "ALL") {
        return campuses;
    }

    return campuses.filter(
        campus => campus.category === category
    );
}


/* =========================================
   3. FILTER BY STATUS
========================================= */

export function filterByStatus(
    campuses: University[],
    status: CampusStatus | "ALL"
): University[] {

    if (status === "ALL") {
        return campuses;
    }

    return campuses.filter(
        campus => campus.status === status
    );
}


/* =========================================
   4. COMBINED FILTER
========================================= */

export function filterCampus(
    campuses: University[],
    filters: CampusFilter
): University[] {

    const {
        keyword = "",
        category = "ALL",
        status = "ALL"
    } = filters;

    let result = campuses;

    result = searchCampus(result, keyword);

    result = filterByCategory(result, category);

    result = filterByStatus(result, status);

    return result;
}
