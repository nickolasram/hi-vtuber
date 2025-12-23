import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import {Legend, Fieldset, Input, Label, Field, Button} from "@headlessui/react";

const Page = () => {
    async function xxx(formdata: FormData) {
        'use server'

        console.log(formdata);
    }
    return(
        <>
            <Navbar />
            <div className={'min-h-[80dvh] flex justify-center items-center w-full'}>
                <div className={'flex justify-center items-center w-fit flex-col gap-5'}>
                    <p>Not a member of HI! VTuber Expo? Go Back</p>
                    <form className={'shadow-black shadow-md rounded-sm p-6'} action={xxx}>
                        <Fieldset>
                            <Legend className={'text-lg font-semibold'}>
                                HI! VTuber Member Login
                            </Legend>
                            <Field>
                                <Label className={'block font-semibold mt-2'}>Email</Label>
                                <Input type={'email'} name={'email'} className={'border rounded-sm pl-2'} />
                            </Field>
                            <Field>
                                <Label className={'block font-semibold mt-2'}>Password</Label>
                                <Input type={'password'} name={'password'} className={'border rounded-sm pl-2'} />
                            </Field>
                            <div className={'w-full flex justify-end'}>
                                <Button type={'submit'} className={'bg-[#cdffd9] cursor-pointer w-20 py-1 rounded-lg border-1 border-black font-semibold mt-2'}>Login</Button>
                            </div>
                        </Fieldset>
                    </form>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default Page;