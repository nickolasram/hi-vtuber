import {Suspense} from 'react'
import MemberDisplay from "@/app/components/members/memberDisplay";
import MemberSelection from "@/app/components/members/memberSelection";
import {StreamerProfileProvider} from "@/app/hooks/contexts";
import {User} from '@/models/user'
import {UserModel} from "@/types";

const Page=async(
    {
        params,
    }:
    {params: Promise<{slug: string[]}>
    }
)=>{
    const {slug}= await params;
    const members:Promise<UserModel[]> = User.find({}, {__v: 0}).lean().then(e=>{
        return e.map(obj=>{
            return({
                ...obj,
                // @ts-expect-error _id exists
                _id: obj._id.toString(),
            } as unknown as UserModel);
        })
    });

    return (
        <div>
            <p>asda</p>
            <StreamerProfileProvider>
                { slug ?
                    <Suspense fallback={<p>Loading...</p>}>
                        <MemberDisplay membersPromise={members} urlShortcut={slug[0]}/>
                    </Suspense>
                    :
                    <Suspense fallback={<p>Loading...</p>}>
                        <MemberSelection membersPromise={members} />
                    </Suspense>
                }
            </StreamerProfileProvider>
        </div>
    )
}

export default Page;