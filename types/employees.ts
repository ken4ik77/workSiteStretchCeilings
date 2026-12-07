import { PaginationParams } from "./globalTypes"

export type GetEmployeesListParams = PaginationParams & {
    search: string,
    isActive: boolean,
    
};