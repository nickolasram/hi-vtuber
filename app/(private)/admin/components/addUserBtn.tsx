"use client"
import {useState} from "react";
import {Button, Checkbox} from "@headlessui/react";
import StandardDialog from "@/app/components/standardizedLayoutComponents/standardizedDialog";
import {
    Field,
    Fieldset,
    Input,
    Label
} from "@headlessui/react";
import toast from "react-hot-toast";

const AddUserBtn = () => {
    const [open, setOpen] = useState(false);
    const [admin, setAdmin] = useState<boolean>(false);
    const [streamer, setStreamer] = useState<boolean>(false);
    const [tempPassword, setTempPassword] = useState<string>("");

    const generatePassword = () => {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-_=+';
        let newPassword = '';
        for (let i = 0; i < 16; i++) {
            newPassword += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        setTempPassword(newPassword);
    };

    async function attemptSignUp(formData: FormData){
        setOpen(false);
        const email = formData.get('email')
        const password = formData.get('password')
        const username = formData.get('username')
        const urlShortcut = formData.get('urlShortcut');
        const admin = !!formData.get('admin');
        const streamer = !!formData.get('streamer');
        const hidden = true
        const response = await fetch('/api/newUser', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, username, urlShortcut, admin, streamer, hidden }),
        }).then(res => {
            if (res.ok) {
                console.log(res)
                return res.json()
            } else {
                console.log(res)
                throw new Error(`${res.statusText}`)
            }
        })
    }

    function handleSubmit(formData: FormData){
        toast.promise(
            attemptSignUp(formData),
            {
                loading: 'Attempting to create user...',
                success: `user created`,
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
        )
    }

    return (
        <>
            <Button onClick={() => {
                generatePassword();
                setOpen(true);
            }} className={'cursor-pointer'}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#cdffd9" width={'45px'} height={'45px'} className={'bg-[#94b9ff] rounded-full shadow-sm shadow-gray-500'}>
                    <path fillRule="evenodd"
                          d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 9a.75.75 0 0 0-1.5 0v2.25H9a.75.75 0 0 0 0 1.5h2.25V15a.75.75 0 0 0 1.5 0v-2.25H15a.75.75 0 0 0 0-1.5h-2.25V9Z"
                          clipRule="evenodd"/>
                </svg>
            </Button>
            <StandardDialog title={'Add User'} open={open} setOpen={setOpen}>
                <form action={handleSubmit}>
                    <Field className={'mb-2'}>
                        <Label className={'block'}>Email</Label>
                        <Input required={true} name={'email'} type={'email'} className={'pr-4 pl-2 border rounded-sm'} id="email"/>
                    </Field>
                    <Field className={'mb-2'}>
                        <Label className={'block'}>Initial Password</Label>
                        <div className={' border rounded-sm flex items-center'}>
                            <Input required={true} value={tempPassword} readOnly={true} name={'password'} className={'pl-2'} id="password"/>
                            <Button
                            onClick={() => {
                                navigator.clipboard.writeText(tempPassword);
                                toast.success('Text Copied');
                            }}
                            className={'cursor-pointer'}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                     strokeWidth="1.5" stroke="gray" className="size-4">
                                    <path strokeLinecap="round" strokeLinejoin="round"
                                          d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75"/>
                                </svg>
                            </Button>
                        </div>
                    </Field>
                    <Field className={'mb-2'}>
                        <Label className={'block'}>Name</Label>
                        <Input required={true} className={'pl-2 border rounded-sm pr-4'} name={'username'} id="username"/>
                    </Field>
                    <Field className={'mb-2'}>
                        <Label className={'block'}>URL Shortcut</Label>
                        <Input className={'pl-2 border rounded-sm pr-4'} name={'urlShortcut'} id="urlShortcut"/>
                    </Field>
                    <Fieldset>
                        <Field className={'flex gap-2 items-center'}>
                            <Checkbox
                                name={'hidden'}
                                checked={true}
                                className={'group block size-4 rounded border-1 border-black bg-white data-checked:border-gray-500 data-checked:bg-black'}>
                            {/* Checkmark icon */}
                                <svg className="stroke-white opacity-0 group-data-checked:opacity-100" viewBox="0 0 14 14" fill="none">
                                    <path d="M3 8L6 11L11 3.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </Checkbox>
                            <Label>
                                Hidden
                            </Label>
                        </Field>
                        <Field className={'flex gap-2 items-center cursor-pointer'}>
                            <Checkbox
                                name={'admin'}
                                id={'admin'}
                                checked={admin}
                                onChange={setAdmin}
                                className={'group block size-4 rounded border-1 border-black bg-white data-checked:border-gray-500 data-checked:bg-black'}>
                                {/* Checkmark icon */}
                                <svg className="stroke-white opacity-0 group-data-checked:opacity-100" viewBox="0 0 14 14" fill="none">
                                    <path d="M3 8L6 11L11 3.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </Checkbox>
                            <Label>
                                Admin
                            </Label>
                        </Field>
                        <Field className={'flex gap-2 items-center cursor-pointer mb-4'}>
                            <Checkbox
                                name={'streamer'}
                                checked={streamer}
                                onChange={setStreamer}
                                className={'group block size-4 rounded border-1 border-black bg-white data-checked:border-gray-500 data-checked:bg-black'}>
                                {/* Checkmark icon */}
                                <svg className="stroke-white opacity-0 group-data-checked:opacity-100" viewBox="0 0 14 14" fill="none">
                                    <path d="M3 8L6 11L11 3.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </Checkbox>
                            <Label>
                                Streamer
                            </Label>
                        </Field>
                    </Fieldset>
                    <Button type="submit" className={'bg-[#cdffd9] border cursor-pointer rounded-sm px-2'}>Submit</Button>
                </form>
            </StandardDialog>
        </>
    )
}

export default AddUserBtn;