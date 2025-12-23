"use client"

import StreamerFBDisplay from "@/app/components/StreamerFBDisplay";
import {Fieldset, Field, Input, Label, Button, Dialog, DialogPanel} from "@headlessui/react";
import {useState, useEffect} from "react";
import {ChromePicker} from 'react-color';
import TextEditor from "@/app/components/TextEditor";
import CancelSaveBtns from "@/app/components/CancelSaveBtns";

const namePlateInfo = `Normally, your name will appear in plain text above the image of your model. However, if you
                            have a stylized image of your name, you can upload it here and it will be displayed instead.
                            See the formatting guidelines for further information.`
const namePlateFormatting = `This image will be displayed within a container that is 240px wide and 60px high (a ratio of 5:1).
                             If your image is fewer than 60px tall or 240px wide, it may appear blurry or pixelated. If the ratio
                             of your image's width-to-height is not generally a 5:1 ratio, it may be appear shrunk and
                              not fill the entire container.`
const fullModelInfo = "This image will be displayed on your profile page in the same manner you can see in the model display preview."
const fullModelFormatting = `This image will be displayed within a container that is 240px wide and 460px high (a ratio of 1:1.9).
                             If your image is fewer than 460px tall or 240px wide, it may appear blurry or pixelated. If the ratio
                             of your image's width-to-height is not generally a 1:1.9 ratio, it may be appear shrunk and
                              not fill the entire container.`
const pfpFormatting = "Your PFP will be displayed at various sizes across the site. The largest it will be displayed is 48px by 48px. If your image is smaller than that, it may appear pixelated or blurry."


const ProfileForm =()=>{
    const [dialogIsOpen, setDialogIsOpen] = useState(false);
    const [dialogContent, setDialogContent] = useState('');
    const [hexValue, setHexValue] = useState('#000');
    const [hexValue2, setHexValue2] = useState('#fff');
    const [isRendered, setIsRendered] = useState(false);
    const handleChangeComplete = (color) =>{
        setHexValue(color.hex);
    }
    const handleChangeComplete2 = (color) =>{
        setHexValue2(color.hex);
    }

    useEffect(()=>{
        setIsRendered(true)
    },[])

    return (
        <div>
            <h3 className={'font-semibold text-xl'}>General Profile</h3>
            <form className={'grid gap-5 grid-cols-1 lg:grid-cols-2 grid-rows-3 lg:grid-rows-[repeat(2,min-content)]'}>
                <div className={'row-start-1 row-end-2 col-start-1 col-end-2 flex flex-col justify-between'}>
                    <Field>
                        <Label className={'block font-semibold'}>Streamer Name</Label>
                        <Input className={'border rounded-sm'}/>
                    </Field>
                    <Field>
                        <Label className={'block font-semibold'}>Oshi Mark</Label>
                        <Input className={'border rounded-sm'}/>
                        <div className={'flex gap-1 items-center'}>
                            <a className={'text-gray-600 block text-sm underline'} href={'https://emojipedia.org/'}>Emoji Lookup</a>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="#4a5565"
                                 className="size-4">
                                <path
                                    d="M6.22 8.72a.75.75 0 0 0 1.06 1.06l5.22-5.22v1.69a.75.75 0 0 0 1.5 0v-3.5a.75.75 0 0 0-.75-.75h-3.5a.75.75 0 0 0 0 1.5h1.69L6.22 8.72Z"/>
                                <path
                                    d="M3.5 6.75c0-.69.56-1.25 1.25-1.25H7A.75.75 0 0 0 7 4H4.75A2.75 2.75 0 0 0 2 6.75v4.5A2.75 2.75 0 0 0 4.75 14h4.5A2.75 2.75 0 0 0 12 11.25V9a.75.75 0 0 0-1.5 0v2.25c0 .69-.56 1.25-1.25 1.25h-4.5c-.69 0-1.25-.56-1.25-1.25v-4.5Z"/>
                            </svg>
                        </div>
                    </Field>
                    <Field>
                        <div className={'flex gap-1'}>
                            <Label className={'block font-semibold'}>PFP Image</Label>
                        </div>
                        <div className={'grid'}>
                            <div
                                className={'h-full w-[10ch] col-start-1 col-end-2 row-start-1 row-end-2 bg-gray-200 border-1 border-gray-600'}></div>
                            <Input type={'file'} accept={'image/*'}  className={'cursor-pointer row-start-1 row-end-2 col-start-1 col-end-2 ml-0.5'}/>
                        </div>
                        <p
                            className={'underline text-gray-600 text-sm cursor-pointer w-fit'}
                            onClick={()=>{
                                setDialogContent(pfpFormatting)
                                setDialogIsOpen(true)
                            }}
                        >
                            formatting guidelines
                        </p>
                    </Field>
                    <Field>
                        <div className={'flex gap-1'}>
                            <Label className={'block font-semibold'}>Name Logo Image</Label>
                            <Button
                                onClick={() => {
                                    setDialogContent(namePlateInfo)
                                    setDialogIsOpen(true)
                                }}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="gray"
                                     className="size-4 cursor-pointer">
                                    <path fillRule="evenodd"
                                          d="M15 8A7 7 0 1 1 1 8a7 7 0 0 1 14 0Zm-6 3.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM7.293 5.293a1 1 0 1 1 .99 1.667c-.459.134-1.033.566-1.033 1.29v.25a.75.75 0 1 0 1.5 0v-.115a2.5 2.5 0 1 0-2.518-4.153.75.75 0 1 0 1.061 1.06Z"
                                          clipRule="evenodd"/>
                                </svg>
                            </Button>
                        </div>
                        <div className={'grid'}>
                            <div
                                className={'h-full w-[10ch] col-start-1 col-end-2 row-start-1 row-end-2 bg-gray-200 border-1 border-gray-600'}></div>
                            <Input type={'file'} accept={'image/*'}  className={'cursor-pointer row-start-1 row-end-2 col-start-1 col-end-2 ml-0.5'}/>
                        </div>
                        <p
                            className={'underline text-gray-600 text-sm cursor-pointer w-fit'}
                            onClick={()=>{
                                setDialogContent(namePlateFormatting)
                                setDialogIsOpen(true)
                            }}
                        >
                            formatting guidelines
                        </p>
                    </Field>
                    <Field>
                        <div className={'flex gap-1'}>
                            <Label className={'block font-semibold'}>Full Model Image</Label>
                            <Button
                                onClick={() => {
                                    setDialogContent(fullModelInfo)
                                    setDialogIsOpen(true)
                                }}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="gray"
                                     className="size-4 cursor-pointer">
                                    <path fillRule="evenodd"
                                          d="M15 8A7 7 0 1 1 1 8a7 7 0 0 1 14 0Zm-6 3.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM7.293 5.293a1 1 0 1 1 .99 1.667c-.459.134-1.033.566-1.033 1.29v.25a.75.75 0 1 0 1.5 0v-.115a2.5 2.5 0 1 0-2.518-4.153.75.75 0 1 0 1.061 1.06Z"
                                          clipRule="evenodd"/>
                                </svg>
                            </Button>
                        </div>
                        <div className={'grid'}>
                            <div
                                className={'h-full w-[10ch] col-start-1 col-end-2 row-start-1 row-end-2 bg-gray-200 border-1 border-gray-600'}></div>
                            <Input type={'file'} accept={'image/*'}  className={'cursor-pointer row-start-1 row-end-2 col-start-1 col-end-2 ml-0.5'}/>
                        </div>
                        <p
                            className={'underline text-gray-600 text-sm cursor-pointer w-fit'}
                            onClick={()=>{
                                setDialogContent(fullModelFormatting)
                                setDialogIsOpen(true)
                            }}
                        >
                            formatting guidelines
                        </p>
                    </Field>
                    <Field>
                        <Label className={'block font-semibold'}>Floor Colors</Label>
                        <div className={'flex gap-4'}>
                            {isRendered &&
                                <>
                                    <ChromePicker color={hexValue} onChangeComplete={handleChangeComplete} width={200} disableAlpha={true} />
                                    <ChromePicker color={hexValue2} onChangeComplete={handleChangeComplete2} width={200} disableAlpha={true} />
                                </>
                            }
                        </div>
                    </Field>

                </div>
                <div className={'col-start-1 col-end-2 lg:col-start-2 lg:col-end-3 row-start-3 row-end-4 lg:row-start-1 lg:row-end-2'}>
                    <div className={'flex flex-col items-center justify-start'}>
                        <p className={'text-gray-600 text-center'}>PFP preview</p>
                        <div className={'flex gap-2'}>
                            <div className={'size-24 border rounded-lg'}>

                            </div>
                            <div className={'size-18 border rounded-lg'}>

                            </div>
                            <div className={'size-12 border rounded-lg'}>

                            </div>
                        </div>
                        <p className={'text-gray-600 text-center mt-6'}>model display preview</p>
                        <StreamerFBDisplay
                            streamerColors={[hexValue, hexValue2]}
                            fbImage={'otherStreamer'}
                            animation={'teleport-animation'}
                            name={'OtherStreamer'}
                            nameplate={'OtherStreamer'}
                        />
                    </div>
                </div>
                <div className={'row-start-2 row-end-3 col-start-1 col-end-2 lg:row-start-2 lg:row-end-3 lg:col-start-1 lg:col-end-3'}>
                    <Field>
                        <Label className={'block font-semibold '}>Description</Label>
                        <TextEditor givenInitialValue={""} />
                    </Field>
                    <CancelSaveBtns />
                </div>
                <Dialog open={dialogIsOpen} onClose={() => setDialogIsOpen(false)} className="relative z-500">
                    <div className="fixed inset-0 flex w-screen items-center justify-center p-4 backdrop-brightness-50">
                        <DialogPanel className="max-w-md p-4 rounded-sm bg-white">
                            <div className={'bg-blue-900 w-full'} onClick={()=>{setDialogIsOpen(false)}}></div>
                            <p>{dialogContent}</p>
                        </DialogPanel>
                    </div>
                </Dialog>
            </form>


        </div>
    )
}

export default ProfileForm