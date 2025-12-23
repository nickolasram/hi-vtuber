"use client"
import {use} from 'react'
import {UserModel} from "@/types";

const UserCard =({user}:{user:UserModel})=>{
    return (
        <div className={'border even:bg-gray-100 border-b-0 pr-5 w-fit flex items-stretch py-1'}>
            <div className={'aspect-square w-12 border mx-2 my-1 flex justify-center items-center bg-gray-200 font-semibold text-gray-800'}>
                {user.streamer ?
                    <img src={user.pfpUrl} alt={'streamer pfp'} />
                    :
                    <p>mod</p>
                }
            </div>
            <div>
                <p className={'text-lg'}>{user.username}</p>
                <div className={'flex gap-2'}>
                    <p>Hidden: {user.hidden.toString()}</p>
                    <p>|</p>
                    <p>Admin: {user.admin.toString()}</p>
                    <p>|</p>
                    <p>Streamer: {user.streamer.toString()}</p>
                </div>
            </div>
        </div>
    )
}

export default function UserList({users}:{users:Promise<UserModel[]>}) {
    const allUsers = use(users)

    return(
        <div>
            {allUsers.map((user,i)=>{
                return(
                    <UserCard key={i} user={user} />
                )
            })}
        </div>
    )
}