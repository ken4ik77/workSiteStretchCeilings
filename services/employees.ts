import { EmployeesListResponse, GetEmployeesListParams, GetEmployeesListResponse, GetListTeamMembers, GetListTeamMembersResponse, GetListTeamResponse, GetListTeamsParams, GetMembersListParams, GetMembersListResponse, GetTeamMembersByIdResponse, ListTeamsResponse, PatchEmployeesListBody, PatchListTeamsBody, PostEmployeesListBody, PostListTeamsBody, PostMembersBody, PostMembersResponse, TeamMembersLeaveBody } from "@/types/employees";
import { proxyServer } from "./serverConfig";
import { SrvRecord } from "dns";



export const getMembers = async (params:GetMembersListParams ) => { 
    const res = await proxyServer.get<GetMembersListResponse>(`/teams`, {params});
    return res.data;
};
export const postMembers = async (teamId: string, body: PostMembersBody) => { 
    const res = await proxyServer.post<PostMembersResponse>(`/teams/${teamId}/members`, body);
    return res.data;
};
export const getListEmployees = async (params:GetEmployeesListParams  ) => { 
    const res = await proxyServer.get<GetEmployeesListResponse>(`/employees`, {params});
    return res.data;
};
export const postListEmployees = async (token: string, body: PostEmployeesListBody ) => { 
    const res = await proxyServer.post<EmployeesListResponse>(`/employees`, body);
    return res.data;
};
export const getEmployeesById = async (id:string ) => { 
    const res = await proxyServer.get<EmployeesListResponse>(`/employees/${id}`,);
    return res.data;
};
export const patchEmployeesById = async (token: string, id:string, body:PatchEmployeesListBody ) => { 
    const res = await proxyServer.patch<EmployeesListResponse>(`/employees/${id}`, body);
    return res.data;
};
export const getListTeams = async (params:GetListTeamsParams ) => { 
    const res = await proxyServer.get<GetListTeamResponse>(`/teams`, {params});
    return res.data;
};
export const postListTeams = async (token: string, body: PostListTeamsBody) => { 
    const res = await proxyServer.post<ListTeamsResponse>(`/teams`, body);
    return res.data;
};
export const getTeamsById = async (id:string ) => { 
    const res = await proxyServer.get<ListTeamsResponse>(`/teams/${id}`,);
    return res.data;
};
export const patchTeamsById = async (token: string, id:string, body:PatchListTeamsBody) => { 
    const res = await proxyServer.patch<ListTeamsResponse>(`/teams/${id}`, body);
    return res.data;
};
export const getTeamMembersList = async (params:GetListTeamMembers  ) => { 
    const res = await proxyServer.get<GetListTeamMembersResponse>(`/team-members`, {params});
    return res.data;
};
export const getTeamMembersListById = async (id:string ) => { 
    const res = await proxyServer.get<GetTeamMembersByIdResponse>(`/team-members/${id}`);
    return res.data;
};
export const postLeaveTeam= async (token: string,id:string, body: TeamMembersLeaveBody) => { 
    const res = await proxyServer.post<GetTeamMembersByIdResponse>(`/team-members/${id}/leave`, body);
    return res.data;
};