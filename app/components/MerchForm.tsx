"use client"

import MerchPreview from "@/app/components/MerchPreview";
import data from '@/data.json'
import {
    Button,
    Dialog,
    DialogPanel,
    DialogTitle,
    Field,
    Input,
    Label
} from "@headlessui/react";
import {useState} from "react";
const exampleMerch = data.merch[0].merch


const MerchForm=()=>{
    const [dialogIsOpen, setDialogIsOpen]=useState(false);
    const [merchName, setMerchName]=useState("");
    const [merchPrice, setMerchPrice]=useState(0);
    const [merchStore, setMerchStore]=useState("");
    const [merchPicture, setMerchPicture]=useState("");
    const [merchLink, setMerchLink]=useState("");

    const resetMerchValues=()=>{
        setMerchName("");
        setMerchPrice(0);
        setMerchStore("");
        setMerchPicture("");
        setMerchLink("");
    }

    return (
        <div>
            <h3 className={'font-semibold text-xl'}>Merch</h3>
            <div className={'grid lg:grid-cols-[repeat(4,1fr)] grid-cols-[repeat(2,1fr)]'}>
                { exampleMerch.map((merch,index)=>(
                    <div className={'flex flex-col w-fit mb-3'} key={index}>
                        <MerchPreview merch={merch} />
                        <div className={'h-7 mt-1 flex gap-4 px-2 justify-center'}>
                            <Button
                                className={'cursor-pointer'}
                                onClick={()=>{
                                    setDialogIsOpen(true);
                                    setMerchName(merch.name);
                                    setMerchPrice(merch.price);
                                    setMerchStore(merch.store);
                                }}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#DAA520" className="size-6">
                                    <path
                                        d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-8.4 8.4a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32l8.4-8.4Z"/>
                                    <path
                                        d="M5.25 5.25a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3V13.5a.75.75 0 0 0-1.5 0v5.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V8.25a1.5 1.5 0 0 1 1.5-1.5h5.25a.75.75 0 0 0 0-1.5H5.25Z"/>
                                </svg>
                            </Button>

                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#888" className="size-6">
                                <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/>
                                <path fillRule="evenodd"
                                      d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 0 1 0-1.113ZM17.25 12a5.25 5.25 0 1 1-10.5 0 5.25 5.25 0 0 1 10.5 0Z"
                                      clipRule="evenodd"/>
                            </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#8B0000" className="size-6">
                                <path fillRule="evenodd"
                                      d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z"
                                      clipRule="evenodd"/>
                            </svg>
                        </div>
                    </div>
                ))
                }
                <div
                    className={`flex justify-center items-center shadow-gray-500 shadow-sm rounded-sm h-65 w-full max-w-45`}
                >
                    <Button
                        className={'cursor-pointer rounded-full'}
                        onClick={()=> {
                            resetMerchValues();
                            setDialogIsOpen(true);
                        }}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#cdffd9" width={'75px'} height={'75px'} className={'bg-[#94b9ff] rounded-full shadow-sm shadow-gray-500'}>
                            <path fillRule="evenodd"
                                  d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 9a.75.75 0 0 0-1.5 0v2.25H9a.75.75 0 0 0 0 1.5h2.25V15a.75.75 0 0 0 1.5 0v-2.25H15a.75.75 0 0 0 0-1.5h-2.25V9Z"
                                  clipRule="evenodd"/>
                        </svg>
                    </Button>
                </div>
            </div>
            <Dialog open={dialogIsOpen} onClose={() => setDialogIsOpen(false)} className="relative z-500">
                <div className="fixed inset-0 flex w-screen items-center justify-center p-4 backdrop-brightness-50">
                    <DialogPanel className="max-w-[90vw] space-y-4 rounded-sm bg-white p-12">
                        <DialogTitle className="font-bold text-lg">Merch Details</DialogTitle>
                        <form className={'flex flex-col gap-4'}>
                            <Field>
                                <Label className={'block font-semibold'}>
                                    Merch Name
                                </Label>
                                <Input
                                    value={merchName}
                                    onChange={(e)=>setMerchName(e.target.value)}
                                    className={'border rounded-sm'} />
                            </Field>
                            <Field>
                                <Label className={'block font-semibold'}>PFP Image</Label>
                                <div className={'grid'}>
                                    <div
                                        className={'h-full w-[10ch] col-start-1 col-end-2 row-start-1 row-end-2 bg-gray-200 border-1 border-gray-600'}></div>
                                    <Input type={'file'} accept={'image/*'}  className={'cursor-pointer row-start-1 row-end-2 col-start-1 col-end-2 ml-0.5'}/>
                                </div>
                            </Field>
                            <Field>
                                <Label className={'block font-semibold'}>
                                    Merch Price
                                </Label>
                                <Input
                                    value={merchPrice}
                                    onChange={(e)=>setMerchPrice(parseFloat(e.target.value))}
                                    type={'number'}
                                    min={0}
                                    className={'border rounded-sm'}
                                />
                            </Field>
                            <Field>
                                <Label className={'block font-semibold'}>
                                    Merch Store
                                </Label>
                                <Input
                                    value={merchStore}
                                    onChange={(e)=>setMerchStore(e.target.value)}
                                    className={'border rounded-sm'}
                                />
                            </Field>
                            <Field>
                                <Label className={'block font-semibold'}>
                                    Merch Link
                                </Label>
                                <Input
                                    value={merchLink}
                                    onChange={(e)=>setMerchLink(e.target.value)}
                                    className={'border rounded-sm'}
                                />
                            </Field>
                            <div className="flex gap-4 justify-start pt-2">
                                <Button
                                    className={'font-semibold bg-red-300 py-1 rounded-sm border cursor-pointer w-18'}
                                    onClick={() => setDialogIsOpen(false)}>
                                    Cancel
                                </Button>
                                <Button
                                    type={'submit'}
                                    className={'font-semibold bg-[#cdffd9] py-1 rounded-sm border cursor-pointer w-18'}
                                    // onClick={() => setDialogIsOpen(false)}
                                >
                                    Save
                                </Button>
                            </div>
                        </form>
                    </DialogPanel>
                </div>
            </Dialog>
        </div>
    )
}
export default MerchForm