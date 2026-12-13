
export interface Meta { 
     page: number,
    limit: number,
    total: number,
    totalPages: number,
    hasNextPage: boolean,
    hasPreviousPage: boolean,
};
export interface PaginationParams {
    page?: number,
    limit?: number,
    sortBy?: string,
    sortOrder?: string,
    search?: string,
};
