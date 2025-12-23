'use server'

import {NextResponse} from "next/server";
import {User} from '@/models/user'

export async function GET(): Promise<NextResponse> {
    try {
        const users = await User.find({}, {__v: 0})
        return NextResponse.json({success: true, data: users}, {status:200});
    } catch (err) {
        return NextResponse.json({error: err}, {status:500});
    }

}