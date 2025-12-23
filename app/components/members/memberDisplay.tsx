"use client"
import {use, useEffect, useState} from 'react';
import {UserModel} from "@/types";
import { useRouter } from 'next/navigation'

// const MemberDisplay =({memberParam}:{memberParam:Promise<any>})=>{
const MemberDisplay =({urlShortcut, membersPromise}:{urlShortcut:string,membersPromise:Promise<UserModel[]>})=>{
    const members = use(membersPromise)
    const member = members.find((member)=>{return member.urlShortcut == urlShortcut})
    const router = useRouter()
    const [selectedMember, setSelectedMember] = useState<UserModel|undefined>(member);
    useEffect(()=>{
        if (member == undefined){
            router.push("/members/")
        }
    })

    const findNewMember =(urlShortcut:string)=>{
        window.history.pushState(null,"",'/members/'+urlShortcut);
        setSelectedMember(
            members.find((member)=>{return member.urlShortcut == urlShortcut})
        )
    }

    if (member == undefined){
        return <div>Streamer Not Found</div>
    }

    return (
        <div className="flex">
            <div className="border">
                <p>{selectedMember?.username}</p>
            </div>
            <div className="border">
                { members.map((member)=>(
                    <p key={member._id} onClick={()=>{findNewMember(member.urlShortcut)}}>{member.username}</p>
                ))

                }
            </div>
        </div>
    )
}

export default MemberDisplay;