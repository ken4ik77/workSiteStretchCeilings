import { NextRequest, NextResponse } from "next/server";
import { globalServer } from "@/services/serverConfig";
import { cookies } from "next/headers";

interface MembersParams {
    params: Promise<{teamId :string}>
}
export const GET = async (req: NextRequest, {params} : MembersParams) => {
    const {teamId} = await params;
    const cookieStorage = await cookies()
    const userParams = Object.fromEntries(req.nextUrl.searchParams.entries());
        const res = await globalServer.get(`/teams/${teamId}/members`, {
           params:userParams,
            headers: {cookie:cookieStorage.toString()}
        })
        return NextResponse.json(res.data);
 };
export const POST = async (req: NextRequest, {params} : MembersParams) => { 
    const {teamId} = await params;
    const cookieStorage = await cookies();
    const body = await req.json();
    const res = await globalServer.post(`/teams/${teamId}/members`, body, {
        headers: {cookie:cookieStorage.toString()}
    })
    return NextResponse.json(res.data);
};