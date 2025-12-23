"use client"

import { useRouter } from "next/navigation";
import {logout} from '@/session/actions'
import {Button} from "@headlessui/react";


const LogoutBtn = () => {
    const router = useRouter();
    return(
        <Button
            onClick={
                ()=>{
                    logout();
                    router.refresh();
                }
            }
            className={'text-gray-800 underline w-fit h-min cursor-pointer'}
        >
            logout
        </Button>
    )
}

export default LogoutBtn