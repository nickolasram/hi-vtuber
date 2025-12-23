"use client"

import {use} from 'react';
import {Button} from '@headlessui/react'
import {useStreamerProfileContext} from "@/app/hooks/contexts";
import {UserModel} from "@/types";

const MemberSelection=({membersPromise}:{membersPromise:Promise<UserModel[]>})=>{
    const members = use(membersPromise)
    return (
        <div>
            { members.map((member,i)=>(
                <a key={i} className={'m-10 block'}
                   href={`/members/${member.urlShortcut}`}
                >
                    {member.username}
                </a>
            ))

            }
        </div>
    )
}

export default MemberSelection;