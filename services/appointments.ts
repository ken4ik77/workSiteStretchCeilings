import { AppointmentBody, AppointmentResponse, GetListAppointmentsParams, GetListAppointmentsResponse } from "@/types/appointments";
import { proxyServer } from "./serverConfig";

export const getListAppointments = async (params:GetListAppointmentsParams) => { 
    const res = await proxyServer.get<GetListAppointmentsResponse>(`/appointments`, {params});
    return res.data;
};
export const postMembers = async (token: string, body: AppointmentBody) => { 
    const res = await proxyServer.post<AppointmentResponse>(`/appointments`, body);
    return res.data;
};
export const getAppointmentsById = async (id:string) => { 
    const res = await proxyServer.get<AppointmentResponse>(`/appointments/${id}`);
    return res.data;
};
export const patchAppointmentsById = async (token: string,id:string, body: AppointmentBody) => { 
    const res = await proxyServer.patch<AppointmentResponse>(`/appointments/${id}`, body);
    return res.data;
};