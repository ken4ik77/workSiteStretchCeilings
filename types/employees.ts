import { Meta, PaginationParams } from "./globalTypes";

export type GetMembersListParams = PaginationParams & {
  teamId: string;
  status?: string;
  stage?: string;
  orderId?: string;
  customerId?: string;
  employeeId?: string;
  warehouseId?: string;
  materialId?: string;
  categoryId?: string;
  type?: string;
  isActive?: boolean;
};
export interface PostMembersResponse {
  id: string;
  createdAt: string;
  updatedAt: string;
  teamId: string;
  employeeId: string;
  joinedAt: string;
  leftAt: string;
}
export type GetMembersListResponse = {items:PostMembersResponse[], meta:Meta, }
export interface PostMembersBody {
  employeeId: string;
  joinedAt: string;
}
export type GetEmployeesListParams = PaginationParams & {
  isActive?: boolean;
};
export type GetEmployeesListResponse = {items:EmployeesListResponse[], meta:Meta};

export interface PostEmployeesListBody {
  userId?: string;
  name: string;
  phone: string;
  position: string;
  isActive?: boolean;
}

export interface EmployeesListResponse {
  id: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  name: string;
  phone: string;
  position: string;
  isActive: boolean;
}
export interface PatchEmployeesListBody {
  userId?: string;
  name?: string;
  phone?: string;
  position?: string;
  isActive?: boolean;
}
export type GetListTeamsParams = PaginationParams & {
  isActive: boolean;
};
export interface ListTeamsResponse {
    id: string;
    createdAt: string;
    updatedAt: string;
    name: string;
    leaderId: string;
    isActive: boolean;
    }
export type GetListTeamResponse = {items:ListTeamsResponse[], meta:Meta};
export interface PostListTeamsBody {
  name: string;
  leaderId?: string;
  isActive?: boolean;
}

export type GetListTeamMembers = PaginationParams & {
  teamId: string;
  employeeId: string;
};
export interface GetTeamMembersByIdResponse {
  id: string;
  createdAt: string;
  updatedAt: string;
  teamId: string;
  employeeId: string;
  joinedAt: string;
  leftAt: string;
}

export type GetListTeamMembersResponse = {items: GetTeamMembersByIdResponse[], meta:Meta};

export interface TeamMembersLeaveBody {
  leftAt: string;
}
