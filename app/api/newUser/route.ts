import {NextResponse, NextRequest} from "next/server";
import {User} from '@/models/user'
import bcrypt from "bcrypt";

export async function POST(req: NextRequest){
    try {
        const body = await req.json();
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(body.password, salt);
        const urlSh = body.urlShortcut == '' ? undefined : body.urlShortcut;
        await User.syncIndexes();
        const newUser = new User({
            username: body.username,
            email: body.email,
            password: hashedPassword,
            urlShortcut: urlSh,
            admin: body.admin,
            streamer: body.streamer,
            hidden: body.hidden,
            pfpUrl: undefined,
            avatarUrl: undefined,
            introduction: body.streamer? '':undefined,
            mosaicColor1: body.streamer? '#000':undefined,
            mosaicColor2: body.streamer? '#fff':undefined,
            pfpZoom:body.streamer? 100:undefined,
            pfpHPlacement:body.streamer? 0:undefined,
            pfpVPlacement:body.streamer? 0:undefined,
            avatarZoom:body.streamer? 100:undefined,
            avatarHPlacement:body.streamer? 0:undefined,
            avatarVPlacement:body.streamer? 0:undefined,
        });
        await newUser.save();
        return NextResponse.json({success: true}, {status:200});
    } catch (err) {
        if (err.errorResponse?.code == 11000) {
            const keyValue = Object.keys(err.errorResponse.keyValue)[0]
            return NextResponse.json({error: err}, {status:522, statusText: `duplicate ${keyValue} entered`});
        }
        return NextResponse.json({error: err}, {status:500});
    }
}