import { Meta, PaginationParams } from "./globalTypes"
export type  AppointmentTypes = "measurement"| "installation"| "service";
export type AppointmentsStatus = "planned"| "en_route"| "in_progress"| "completed"| "cancelled"



export type GetListAppointmentsParams = PaginationParams & {
    orderId?: string,
    type?: AppointmentTypes,
    status?: AppointmentsStatus,
    teamId?: string,
    employeeId?:string,
};
export interface GetListAppointmentsResponse {
    items: AppointmentResponse[],
    meta: Meta,
}
export interface AppointmentBody {
  orderId: string,
  type: AppointmentTypes,
  startsAt: string,
  endsAt:string,
  status?: AppointmentsStatus ,
  teamId?: string,
  employeeId?: string,
  notes?: string  
};


export type AppointmentResponse = AppointmentBody & {
    id:string;
    createdAt:string,
    updatedAt:string,
}