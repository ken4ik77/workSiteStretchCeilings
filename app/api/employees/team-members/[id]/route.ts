import { NextRequest, NextResponse } from "next/server";
import { globalServer } from "@/services/serverConfig";
import { cookies } from "next/headers";

interface TeamMembersParam {
    param: Promise<{id:string}>
}

export const GET = async (req: NextRequest, {param} : TeamMembersParam) => {
    const {id} = await param;
    const cookieStorage = await cookies()
    const params = Object.fromEntries(req.nextUrl.searchParams.entries());
        const res = await globalServer.get(`/team-members/${id}`, {
            params,
            headers: {cookie:cookieStorage.toString()}
        })
        return NextResponse.json(res.data);
 };
