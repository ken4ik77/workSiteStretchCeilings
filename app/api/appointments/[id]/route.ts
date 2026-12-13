import { NextRequest, NextResponse } from "next/server";
import { globalServer } from "@/services/serverConfig";
import { cookies } from "next/headers";

interface AppointmentsParam {
    params : Promise<{id:string}>
}
export const GET = async (req: NextRequest) => {
    const cookieStorage = await cookies()
    const params = Object.fromEntries(req.nextUrl.searchParams.entries());
        const res = await globalServer.get('/appointments', {
            params,
            headers: {cookie:cookieStorage.toString()}
        })
        return NextResponse.json(res.data);
 };
export const PATCH = async (req: NextRequest , {params}: AppointmentsParam) => { 
    const {id} = await params;
    const cookieStorage = await cookies();
    const body = await req.json();
    const res = await globalServer.post(`/appointments/${id}`, body, {
        headers: {cookie:cookieStorage.toString()}
    })
    return NextResponse.json(res.data);
};