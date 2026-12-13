import { globalServer } from "@/services/serverConfig";
import { AxiosError } from "axios";
import { NextRequest, NextResponse } from "next/server"

export const POST = async (req: NextRequest) => {
    try {
        const body = await req.json();
        const res = await globalServer.post("/auth/register", body);
        return NextResponse.json(res.data);
    } catch (error) {
        const err = error as AxiosError<{ message: string }>;
        return NextResponse.json(
            { error: err.response?.data.message || err.message },
            { status: err.response?.status || 500 },
        );
    
    };
}