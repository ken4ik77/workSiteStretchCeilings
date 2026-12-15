import { NextRequest, NextResponse } from "next/server";
import { globalServer } from "@/services/serverConfig";
import { cookies } from "next/headers";

export const GET = async (req: NextRequest) => {
    const cookieStorage = await cookies()
    const params = Object.fromEntries(req.nextUrl.searchParams.entries());
        const res = await globalServer.get('/team-members', {
            params,
            headers: {cookie:cookieStorage.toString()}
        })
        return NextResponse.json(res.data);
 };
