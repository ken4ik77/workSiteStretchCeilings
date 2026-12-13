import { NextRequest, NextResponse } from "next/server";
import { globalServer } from "@/services/serverConfig";
import { cookies } from "next/headers";


interface LeaveParam {
    param: Promise<{id:string}>
}

export const POST = async (req: NextRequest, {param} :LeaveParam) => { 
    const {id} = await param;
    const cookieStorage = await cookies();
    const body = await req.json();
    const res = await globalServer.post(`/team-members/${id}/leave`, body, {
        headers: {cookie:cookieStorage.toString()}
    })
    return NextResponse.json(res.data);
};