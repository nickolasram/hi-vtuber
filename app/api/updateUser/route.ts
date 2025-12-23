import {NextRequest, NextResponse} from "next/server";
import bcrypt from "bcrypt";
import {User} from "@/models/user";
import {getIronSession} from "iron-session";
import {SessionData, sessionOptions} from "@/session/lib";
import {cookies} from "next/headers";

export async function POST(req: NextRequest){
    const body = await req.json();
    const updates = Object.entries(body)
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
    const user = await User.findOne({ _id: session._id }, {__v:0});
    try {
        updates.map(entry=>{
            // if updating password, encrypt
            user[entry[0]]  = entry[1];
        })
        await user.save();
        return NextResponse.json({success: true}, {status:200});
    } catch (err) {
        return NextResponse.json({error: err}, {status:500});
    }
}