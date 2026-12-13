import { NextRequest, NextResponse } from "next/server";
import { globalServer } from "@/services/serverConfig";
import { cookies } from "next/headers";

interface MembersParams {
    param: Promise<{teamId :string}>
}
export const GET = async (req: NextRequest, {param} : MembersParams) => {
    const {teamId} = await param;
    const cookieStorage = await cookies()
    const params = Object.fromEntries(req.nextUrl.searchParams.entries());
        const res = await globalServer.get(`/teams/${teamId}/members`, {
            params,
            headers: {cookie:cookieStorage.toString()}
        })
        return NextResponse.json(res.data);
 };
export const POST = async (req: NextRequest, {param} : MembersParams) => { 
    const {teamId} = await param
    const cookieStorage = await cookies();
    const body = await req.json();
    const res = await globalServer.post(`/teams/${teamId}/members`, body, {
        headers: {cookie:cookieStorage.toString()}
    })
    return NextResponse.json(res.data);
};