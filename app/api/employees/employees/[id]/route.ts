import { NextRequest, NextResponse } from "next/server";
import { globalServer } from "@/services/serverConfig";
import { cookies } from "next/headers";

interface EmployeesParam {
    param : Promise<{id: string}>
}

export const GET = async (req: NextRequest, {param} : EmployeesParam) => {
    const {id} = await param;
    const cookieStorage = await cookies()
    const params = Object.fromEntries(req.nextUrl.searchParams.entries());
        const res = await globalServer.get(`/employees/${id}`, {
            params,
            headers: {cookie:cookieStorage.toString()}
        })
        return NextResponse.json(res.data);
 };
export const POST = async (req: NextRequest, {param} :EmployeesParam) => { 
    const {id} = await param;
    const cookieStorage = await cookies();
    const body = await req.json();
    const res = await globalServer.post(`/employees/${id}`, body, {
        headers: {cookie:cookieStorage.toString()}
    })
    return NextResponse.json(res.data);
};