import { NextRequest, NextResponse } from "next/server";
import { globalServer } from "@/services/serverConfig";
import { cookies } from "next/headers";

interface TeamMembersParam {
    params: Promise<{id:string}>
}

export const GET = async (req: NextRequest, {params} : TeamMembersParam) => {
    const {id} = await params;
    const cookieStorage = await cookies()
        const res = await globalServer.get(`/team-members/${id}`, {
            headers: {cookie:cookieStorage.toString()}
        })
        return NextResponse.json(res.data);
 };
