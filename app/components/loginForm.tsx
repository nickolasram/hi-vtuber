"use client"

import {Button, Field, Fieldset, Input, Label, Legend} from "@headlessui/react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

const LoginForm=()=>{
    const router = useRouter();
    async function attemptLogin(formData: FormData){
        const email = formData.get('email')
        const password = formData.get('password')
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        }).then(res => {
            if (res.ok) {
                return res.json()
            } else {
                throw new Error(`${res.statusText}`)
            }
        })
    }

    function handleSubmit(formData: FormData){
        toast.promise(
            attemptLogin(formData),
            {
                loading: 'Attempting Login...',
                success: 'Successfully logged in',
                error: (err) => `${err}`,
            },
            {
                style: {
                    minWidth: '250px'
                },
                success: {
                    duration: 1000,
                }
            }
        ).then(()=>{router.refresh()})
    }

    return(
        <form action={handleSubmit} className="shadow-black shadow-md p-5 w-fit">
            <Fieldset>
                <Legend className={'text-2xl mb-2 font-semibold'}>Login</Legend>
                <Field className={'mb-2'}>
                    <Label  className={'block font-semibold'}>Email</Label>
                    <Input className={'border rounded-sm pl-2'} type="email" name="email" id="email" placeholder="Email" />
                </Field>
                <Field className={'mb-4'}>
                    <Label  className={'block font-semibold'}>Password</Label>
                    <Input className={'border rounded-sm pl-2'} type="password" name="password" id="password" placeholder="Password" />
                </Field>
            </Fieldset>
            <Button type="submit" className={'bg-[#cdffd9] border cursor-pointer rounded-sm px-2'}>Enter</Button>
        </form>
    )
}

export default LoginForm;
