import {NextResponse, NextRequest} from "next/server";
import {User} from '@/models/user'
import bcrypt from "bcrypt";
import {getSession} from "@/session/actions";

export async function POST(req: NextRequest){
    try {
        const session = await getSession();
        const body = await req.json();
        const user = await User.findOne({ email: body.email }, {__v:0});
        if (!user) {
            return NextResponse.json({error: 'No user with that email found'}, {status:599, statusText: 'No user with that email found'});
        }
        const isMatch = await bcrypt.compare(body.password, user.password);
        if (!isMatch) {
            return NextResponse.json({error: 'Incorrect password'}, {status:550, statusText: 'Incorrect password'});
        }
        session.isLoggedIn = true;
        session._id = user._id;
        session.admin = user.admin;
        session.streamer = user.streamer;
        await session.save();
        return NextResponse.json({success: true}, {status:200});
    } catch (err) {
        return NextResponse.json({error: err}, {status:500});
    }
}
