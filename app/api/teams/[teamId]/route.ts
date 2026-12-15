import { NextRequest, NextResponse } from "next/server";
import { globalServer } from "@/services/serverConfig";
import { cookies } from "next/headers";

interface TeamsIdParams {
    params : Promise<{teamId:string}>
}

export const GET = async (req: NextRequest, {params} : TeamsIdParams) => {
    const {teamId} = await params;
    const cookieStorage = await cookies()
        const res = await globalServer.get(`/teams/${teamId}`, {
            headers: {cookie:cookieStorage.toString()}
        })
        return NextResponse.json(res.data);
 };
export const PATCH = async (req: NextRequest, {params} : TeamsIdParams) => { 
const {teamId} = await params;
    const cookieStorage = await cookies();
    const body = await req.json();
    const res = await globalServer.patch(`/teams/${teamId}`, body, {
        headers: {cookie:cookieStorage.toString()}
    })
    return NextResponse.json(res.data);
};