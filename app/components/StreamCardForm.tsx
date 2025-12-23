"use client"

import StreamCard from "@/app/components/StreamCard";
import {useState} from "react";
import {ChromePicker} from 'react-color';
import {Field, Label} from "@headlessui/react";
import CancelSaveBtns from "@/app/components/CancelSaveBtns";

const StreamCardForm=()=>{
    const [backgroundHex,setBackgroundHex] = useState("#800");
    const bgHexChangeComplete = (color) =>{
        setBackgroundHex(color.hex);
    }
    const [nameBgHex,setNameBg] = useState("#080");
    const nameBgHexChangeComplete = (color) =>{
        setNameBg(color.hex);
    }
    const [nameColorHex,setNameColorHex] = useState("#800");
    const nameColorHexChangeComplete = (color) =>{
        setNameColorHex(color.hex);
    }
    const [textColorHex,setTextColorHex] = useState("#008");
    const textColorHexChangeComplete = (color) =>{
        setTextColorHex(color.hex);
    }
    const [borderHex,setBorderHex] = useState("#080");
    const borderHexChangeComplete = (color) =>{
        setBorderHex(color.hex);
    }
    const [pfpBorderHex,setPfpBorderHex] = useState("#080");
    const pfpBorderHexChangeComplete = (color) =>{
        setPfpBorderHex(color.hex);
    }
    return (
        <div className={'flex lg:flex-row flex-col-reverse gap-5'}>
            <form className='flex flex-col gap-5'>
                <div className="flex gap-2">
                    <Field>
                        <Label className={'block font-semibold'}>Background Color</Label>
                        <ChromePicker disableAlpha={true} onChangeComplete={bgHexChangeComplete} color={backgroundHex} />
                    </Field>
                    <Field>
                        <Label className={'block font-semibold'}>Name Background Color</Label>
                        <ChromePicker disableAlpha={true} onChangeComplete={nameBgHexChangeComplete} color={backgroundHex} />
                    </Field>
                </div>
                <div className="flex gap-2">
                    <Field>
                        <Label className={'block font-semibold'}>Border Color</Label>
                        <ChromePicker disableAlpha={true} onChangeComplete={borderHexChangeComplete} color={borderHex} />
                    </Field>
                    <Field>
                        <Label className={'block font-semibold'}>PFP Border Color</Label>
                        <ChromePicker disableAlpha={true} onChangeComplete={pfpBorderHexChangeComplete} color={pfpBorderHex} />
                    </Field>
                </div>
                <div className="flex gap-2">
                    <Field>
                        <Label className={'block font-semibold'}>Title & Time Text Color</Label>
                        <ChromePicker disableAlpha={true} onChangeComplete={textColorHexChangeComplete} color={textColorHex} />
                    </Field>
                    <Field>
                        <Label className={'block font-semibold'}>Name Text Color</Label>
                        <ChromePicker disableAlpha={true} onChangeComplete={nameColorHexChangeComplete} color={nameColorHex} />
                    </Field>
                </div>
                <CancelSaveBtns />
            </form>
            <div className="w-75">
                <p className={'text-center text-gray-600'}>example</p>
                <StreamCard
                    backgroundHex={backgroundHex}
                    nameBgHex={nameBgHex}
                    nameColorHex={nameColorHex}
                    textColorHex={textColorHex}
                    borderHex={borderHex}
                    pfpBorderHex={pfpBorderHex}
                    timeString={'1 pm'}
                    titleString={'Karaoke Stream'}
                    nameString={'StreamerName'}
                    twitchBoolean={false}
                    youtubeBoolean={false}
                    iriamBoolean={false}
                    pfpString={"OtherStreamer"}
                />
            </div>
        </div>
    )
}

export default StreamCardForm;