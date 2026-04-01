import connectDb from "@/db/connectDb";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        await connectDb();
        const users = await User.find({});
        return NextResponse.json({ 
            success: true, 
            users 
        });
    } catch (error) {
        return NextResponse.json({ 
            success: false, 
            error: error.message 
        }, { status: 500 });
    }
}
