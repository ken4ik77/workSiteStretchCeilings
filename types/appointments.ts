import { Meta, PaginationParams } from "./globalTypes"

export type GetListAppointmetsParams = PaginationParams & {
    orderId?: string,
    type?: string,
    status? :string,
    teamId?: string,
    employeeId?:string,
};

export interface ListAppointmetsBody {
  orderId: string,
  type: string,
  startsAt: string,
  endsAt:string,
  status?: string,
  teamId?: string,
  employeeId?: string,
  notes?: string  
};
export type GetListAppointmetsResponse = Meta & ListAppointmetsBody & {
    id:string;
    createdAt:string,
    updatedAt:string,
};

export type ListAppointmentsResponse = ListAppointmetsBody & {
    id:string;
    createdAt:string,
    updatedAt:string,
}