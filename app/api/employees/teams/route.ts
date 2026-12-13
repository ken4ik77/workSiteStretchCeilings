import { NextRequest, NextResponse } from "next/server";
import { globalServer } from "@/services/serverConfig";
import { cookies } from "next/headers";

export const GET = async (req: NextRequest) => {
    const cookieStorage = await cookies()
    const params = Object.fromEntries(req.nextUrl.searchParams.entries());
        const res = await globalServer.get('/teams', {
            params,
            headers: {cookie:cookieStorage.toString()}
        })
        return NextResponse.json(res.data);
 };
export const POST = async (req: NextRequest) => { 
    const cookieStorage = await cookies();
    const body = await req.json();
    const res = await globalServer.post('/teams', body, {
        headers: {cookie:cookieStorage.toString()}
    })
    return NextResponse.json(res.data);
};