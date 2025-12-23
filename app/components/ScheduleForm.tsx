"use client"

import {FormEvent, useState, useRef} from "react";
import {IStream} from "@/types";
import iriamLogo from '@/public/images/IRIAMSmall.png'
import {
    Button,
    Checkbox,
    Dialog,
    DialogPanel,
    DialogTitle,
    Field,
    Fieldset,
    Input,
    Label
} from "@headlessui/react";
import 'react-calendar/dist/Calendar.css';
import CancelSaveBtns from "@/app/components/CancelSaveBtns";
import toast, { Toaster } from 'react-hot-toast';

const newMockData =[
    {
        dateTime: 'November 13, 2025 011:15 GMT-05:00',
        title: 'stream title 3',
        streamer: 'me',
        youtube: true,
        twitch: true,
        iriam: true,
        id: '0004',
        hidden: false
    },
    {
        dateTime: 'November 12, 2025 01:15 GMT-05:00',
        title: 'Playing The Calling',
        streamer: 'me',
        youtube: true,
        twitch: true,
        iriam: false,
        id: '0001',
        hidden: true
    },
    {
        dateTime: 'November 12, 2025 05:15 GMT-05:00',
        title: 'unarchived Karaoke Stream!',
        streamer: 'me',
        youtube: true,
        twitch: true,
        iriam: true,
        id: '0002',
        hidden: false
    },
    {
        dateTime: 'November 13, 2025 09:15 GMT-05:00',
        title: 'stream title 2',
        streamer: 'me',
        youtube: true,
        twitch: true,
        iriam: true,
        id: '0003',
        hidden: false
    },
]

const defaultFormValues = {
    iriam: true,
    twitch: true,
    youtube: true,
    title: '',
    dateTime: ''
}

const ScheduleForm = () => {
    const [iriamBoolean,setIriamBoolean] = useState(false);
    const [youtubeBoolean,setYoutubeBoolean] = useState(false);
    const [twitchBoolean,setTwitchBoolean] = useState(false);
    const [titleString,setTitleString] = useState('');
    const [dateTime, setDateTime] = useState<string>(new Date().toString());
    const [dialogIsOpen, setDialogIsOpen] = useState(false);
    const [hidingDialogIsOpen, setHidingDialogIsOpen] = useState(false);
    const [streamOfFocus, setStreamOfFocus] = useState<IStream|null>(null);


    const fetchStreamsData=async ()=>{
        const response = await fetch('/api/streams');
        if (response.ok) {
            const data = await response.json();
            console.log(data);
            return Promise.resolve();
        } else {
            return Promise.reject();
        }
    }

    const fetchCookyData=async ()=>{
        const response = await fetch('/api/streamerInfo');
        if (response.ok) {
            const data = await response.json();
            console.log(data);
            return Promise.resolve();
        } else {
            return Promise.reject();
        }
    }

    const logForm=(e:FormEvent<HTMLFormElement>)=>{
        console.log({
            iriam: iriamBoolean,
            twitch: twitchBoolean,
            youtube: youtubeBoolean,
            title: titleString,
            dateTime: new Date(dateTime)
        })
        setDialogIsOpen(false);
    }

    const formattedDate=(givenDate: Date)=>{
        const options = {
            weekday: "long",
            month: "long",
            day: "numeric",
        };
        // @ts-expect-error it doesn't know what it's talking about
        const format = new Intl.DateTimeFormat("en-US", options)
        return format.format(givenDate)
    }

    const toDateTimeLocalInput =(givenDate: string)=>{
        const date = new Date(givenDate);
        let hours = date.getHours().toString();
        if(hours.length < 2){
            hours = "0"+hours;
        }
        return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}T${hours}:${date.getMinutes()}`;
    }

    const groupedDates=()=>{
        interface streamDay {
            date:Date;
            streams:IStream[];
        }
        const compareDates=(dateA:Date,dateB:Date)=>{
            if(dateA.getFullYear() != dateB.getFullYear()){
                return false;
            }
            if(dateA.getMonth() != dateB.getMonth()){
                return false;
            }
            if(dateA.getDate() != dateB.getDate()){
                return false;
            }
            return true;
        }
        const streamArray:streamDay[] = [];
        for (const stream of newMockData){
            if (streamArray.length==0) {
                streamArray.push({
                    date: new Date(stream.dateTime),
                    streams: [stream]
                });
            } else {
                let unique = true;
                for (const streamDay of streamArray){
                    if (compareDates(new Date(stream.dateTime), streamDay.date)){
                        streamDay.streams.push(stream);
                        unique = false;
                        break;
                    }
                }
                if (unique){
                    streamArray.push({
                        date: new Date(stream.dateTime),
                        streams:[stream]
                    })
                }
            }
        }
        streamArray.sort((a,b)=>(a.date.getTime()-b.date.getTime()))
        return streamArray;
    }

    const StreamSummary =({scheduledStream}: { scheduledStream:IStream })=>{
        const streamDate = new Date(scheduledStream.dateTime);
        const meridian = streamDate.getHours() > 11 ? 'pm' : 'am'
        return (
            <div className={'flex'}>
                <div className={'max-w-60 bg-white border-black border-1 rounded-sm  mb-2 min-w-80'}>
                    <div className={'flex gap-5 border-b-0 border-inherit justify-between px-2 h-7 items-center'}>
                        <p>{scheduledStream.title}</p>
                        <p>{streamDate.getHours()%12}:{streamDate.getMinutes()} {meridian}</p>
                    </div>
                    <div className={'flex gap-3 justify-start py-1 px-2 '}>
                        { scheduledStream.twitch &&
                            <div className={`size-5 flex justify-center items-center pt-1`}>
                                <svg id="Layer_1" xmlns="http://www.w3.org/2000/svg"
                                     x="0px" y="0px"
                                     viewBox="0 0 2400 2800"
                                     className={'w-full'}
                                >
                                    <title>Asset 2</title>
                                    <g>
                                        <polygon fill={'#FFFFFF'} points="2200,1300 1800,1700 1400,1700 1050,2050 1050,1700 600,1700 600,200 2200,200 	"/>
                                        <g>
                                            <g id="Layer_1-2">
                                                <path className="st1" fill={'#9146FF'} d="M500,0L0,500v1800h600v500l500-500h400l900-900V0H500z M2200,1300l-400,400h-400l-350,350v-350H600V200h1600
                                        V1300z"/>
                                                <rect x="1700" y="550" className="st1" width="200" height="600" fill={'#9146FF'}/>
                                                <rect x="1150" y="550" className="st1" width="200" height="600" fill={'#9146FF'}/>
                                            </g>
                                        </g>
                                    </g>
                                </svg>
                            </div>
                        }
                        { scheduledStream.youtube &&
                            <div  className={`size-5 flex justify-center items-center`}>
                                <svg viewBox="5.368 7.414 53.9 43.9" xmlns="http://www.w3.org/2000/svg"><path fill="#FFF" d="M41.272 31.81c-4.942-2.641-9.674-5.069-14.511-7.604v15.165c5.09-2.767 10.455-5.301 14.532-7.561h-.021z"/><path fill="#E8E0E0" d="M41.272 31.81c-4.942-2.641-14.511-7.604-14.511-7.604l12.758 8.575c.001 0-2.324 1.289 1.753-.971z"/><path fill="#CD201F" d="M27.691 51.242c-10.265-.189-13.771-.359-15.926-.803-1.458-.295-2.725-.95-3.654-1.9-.718-.719-1.289-1.816-1.732-3.338-.38-1.268-.528-2.323-.739-4.9-.323-5.816-.4-10.571 0-15.884.33-2.934.49-6.417 2.682-8.449 1.035-.951 2.239-1.563 3.591-1.816 2.112-.401 11.11-.718 20.425-.718 9.294 0 18.312.317 20.426.718 1.689.317 3.273 1.267 4.203 2.492 2 3.146 2.035 7.058 2.238 10.118.084 1.458.084 9.737 0 11.195-.316 4.836-.57 6.547-1.288 8.321-.444 1.12-.823 1.711-1.479 2.366a7.085 7.085 0 0 1-3.76 1.922c-8.883.668-16.426.813-24.987.676zM41.294 31.81c-4.942-2.641-9.674-5.09-14.511-7.625v15.166c5.09-2.767 10.456-5.302 14.532-7.562l-.021.021z"/></svg>
                            </div>
                        }
                        { scheduledStream.iriam &&
                            <img
                                className={'size-5'}
                                src={iriamLogo.src}
                            />
                        }
                    </div>
                </div>
                <div className={'h-7 flex gap-2 pl-2'}>
                    <Button
                        onClick={() => {
                            setIriamBoolean(scheduledStream.iriam);
                            setTitleString(scheduledStream.title);
                            setDateTime(toDateTimeLocalInput(scheduledStream.dateTime));
                            setTwitchBoolean(scheduledStream.twitch);
                            setYoutubeBoolean(scheduledStream.youtube);
                            setDialogIsOpen(true)
                        }}
                        className={'cursor-pointer'}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#DAA520" className="size-6">
                            <path
                                d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-8.4 8.4a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32l8.4-8.4Z"/>
                            <path
                                d="M5.25 5.25a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3V13.5a.75.75 0 0 0-1.5 0v5.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V8.25a1.5 1.5 0 0 1 1.5-1.5h5.25a.75.75 0 0 0 0-1.5H5.25Z"/>
                        </svg>
                    </Button>
                    <Button
                        onClick={() => {
                            // setStreamOfFocus(scheduledStream)
                            // setHidingDialogIsOpen(true)
                            toast.promise(
                                fetchStreamsData(),
                                {
                                    loading: 'Saving...',
                                    success: <b>Success</b>,
                                    error: <b>Unsuccessful</b>
                                }
                            )
                        }}
                        className={'cursor-pointer'}
                    >
                        {scheduledStream.hidden &&
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#444"
                                 className="size-6">
                                <path fillRule="evenodd"
                                      d="M3.28 2.22a.75.75 0 0 0-1.06 1.06l14.5 14.5a.75.75 0 1 0 1.06-1.06l-1.745-1.745a10.029 10.029 0 0 0 3.3-4.38 1.651 1.651 0 0 0 0-1.185A10.004 10.004 0 0 0 9.999 3a9.956 9.956 0 0 0-4.744 1.194L3.28 2.22ZM7.752 6.69l1.092 1.092a2.5 2.5 0 0 1 3.374 3.373l1.091 1.092a4 4 0 0 0-5.557-5.557Z"
                                      clipRule="evenodd"/>
                                <path
                                    d="m10.748 13.93 2.523 2.523a9.987 9.987 0 0 1-3.27.547c-4.258 0-7.894-2.66-9.337-6.41a1.651 1.651 0 0 1 0-1.186A10.007 10.007 0 0 1 2.839 6.02L6.07 9.252a4 4 0 0 0 4.678 4.678Z"/>
                            </svg>
                        }
                        {!scheduledStream.hidden &&
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#888" className="size-6">
                                <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/>
                                <path fillRule="evenodd"
                                      d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 0 1 0-1.113ZM17.25 12a5.25 5.25 0 1 1-10.5 0 5.25 5.25 0 0 1 10.5 0Z"
                                      clipRule="evenodd"/>
                            </svg>
                        }
                    </Button>
                    <Button
                    onClick={() => {fetchCookyData()}}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#8B0000" className="size-6">
                            <path fillRule="evenodd"
                                  d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z"
                                  clipRule="evenodd"/>
                        </svg>
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className={'w-full min-h-[70vh]'}>
            <Toaster />
            <h3 className={'font-semibold text-xl mb-2'}>Schedule</h3>
            <div className={'flex items-center text-gray-600 gap-1'}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-4">
                    <path fillRule="evenodd"
                          d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-7-4a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM9 9a.75.75 0 0 0 0 1.5h.253a.25.25 0 0 1 .244.304l-.459 2.066A1.75 1.75 0 0 0 10.747 15H11a.75.75 0 0 0 0-1.5h-.253a.25.25 0 0 1-.244-.304l.459-2.066A1.75 1.75 0 0 0 9.253 9H9Z"
                          clipRule="evenodd"/>
                </svg>
                <p>All dates & times are converted to the end user&#39;s local timezone</p>
            </div>
            {groupedDates().map((stream, index) => (
                <div key={index} className={'mb-3'}>
                    <p className={'pl-2 text-lg font-semibold'}>{formattedDate(stream.date)}</p>
                    <div>
                        {stream.streams.map((streamSlot, index) => (
                            <StreamSummary scheduledStream={streamSlot} key={index}/>
                        ))
                        }
                    </div>
                </div>
            ))}
            <p className={'mt-3 text-gray-600'}>Add New Stream</p>
            <div className={'max-w-60 bg-white border min-w-80 rounded-sm p-1 pt-2 pl-2'}>
                <Button
                    className={'cursor-pointer rounded-full'}
                    onClick={() => {
                        setYoutubeBoolean(defaultFormValues.youtube)
                        setTwitchBoolean(defaultFormValues.twitch)
                        setIriamBoolean(defaultFormValues.iriam)
                        setTitleString(defaultFormValues.title)
                        setDateTime(defaultFormValues.dateTime)
                        setDialogIsOpen(true)
                    }}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#cdffd9" width={'45px'} height={'45px'} className={'bg-[#94b9ff] rounded-full shadow-sm shadow-gray-500'}>
                        <path fillRule="evenodd"
                              d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 9a.75.75 0 0 0-1.5 0v2.25H9a.75.75 0 0 0 0 1.5h2.25V15a.75.75 0 0 0 1.5 0v-2.25H15a.75.75 0 0 0 0-1.5h-2.25V9Z"
                              clipRule="evenodd"/>
                    </svg>
                </Button>
            </div>
            <Dialog open={dialogIsOpen} onClose={() => setDialogIsOpen(false)} className="relative z-500">
                <div className="fixed inset-0 flex w-screen items-center justify-center p-4 backdrop-brightness-50">
                    <DialogPanel className="max-w-[90vw] space-y-4 rounded-sm bg-white p-12">
                        <DialogTitle className="font-bold">Stream Details</DialogTitle>
                        <div className="flex items-start gap-5">
                            <form
                                className={'flex flex-col gap-2'}
                                onSubmit={(e)=>{
                                    e.preventDefault();
                                    logForm(e)
                                }}
                                onReset={(e)=>{
                                    e.preventDefault();
                                    setDialogIsOpen(false);
                                }}
                            >
                                <Field>
                                    <Label className={'block'}>
                                        Stream Title
                                    </Label>
                                    <Input
                                        value={titleString}
                                        onChange={(e)=>{setTitleString(e.target.value)}}
                                        className={'rounded-sm border pl-2 w-120'}/>
                                </Field>
                                <Field>
                                    <Label className={'block'}>
                                        Stream Date & Time
                                    </Label>
                                    <Input
                                        required={true}
                                        value={typeof dateTime==null?undefined:dateTime!.toString()}
                                        onChange={(e)=>{setDateTime(e.target.value)}}
                                        // onChange={(e)=>console.log(e.target.value)}
                                        type={'datetime-local'} className={'pl-2 rounded-sm border'}/>
                                </Field>
                                <Fieldset className={'flex flex-col items-start gap-2 mt-2'}>
                                    <Field className={'flex gap-2 items-center'}>
                                        <Checkbox
                                            checked={twitchBoolean}
                                            onChange={setTwitchBoolean}
                                            className={'group block size-4 rounded border-1 border-black bg-white data-checked:border-gray-500 data-checked:bg-black'}>
                                            {/* Checkmark icon */}
                                            <svg className="stroke-white opacity-0 group-data-checked:opacity-100" viewBox="0 0 14 14" fill="none">
                                                <path d="M3 8L6 11L11 3.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </Checkbox>
                                        <Label className={'size-5 pt-1  flex justify-center items-center'}>
                                            <svg id="Layer_1" xmlns="http://www.w3.org/2000/svg"
                                                 x="0px" y="0px"
                                                 viewBox="0 0 2400 2800"
                                            >
                                                <title>Asset 2</title>
                                                <g>
                                                    <polygon fill={'#FFFFFF'} points="2200,1300 1800,1700 1400,1700 1050,2050 1050,1700 600,1700 600,200 2200,200 	"/>
                                                    <g>
                                                        <g id="Layer_1-2">
                                                            <path className="st1" fill={'#9146FF'} d="M500,0L0,500v1800h600v500l500-500h400l900-900V0H500z M2200,1300l-400,400h-400l-350,350v-350H600V200h1600V1300z"/>
                                                            <rect x="1700" y="550" className="st1" width="200" height="600" fill={'#9146FF'}/>
                                                            <rect x="1150" y="550" className="st1" width="200" height="600" fill={'#9146FF'}/>
                                                        </g>
                                                    </g>
                                                </g>
                                            </svg>
                                        </Label>
                                    </Field>
                                    <Field className={'flex gap-2 items-center'}>
                                        <Checkbox
                                            checked={youtubeBoolean}
                                            onChange={setYoutubeBoolean}
                                            className={'group block size-4 rounded border-1 border-black bg-white data-checked:border-gray-500 data-checked:bg-black'}>
                                            {/* Checkmark icon */}
                                            <svg className="stroke-white opacity-0 group-data-checked:opacity-100" viewBox="0 0 14 14" fill="none">
                                                <path d="M3 8L6 11L11 3.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </Checkbox>
                                        <Label className={'size-6 flex justify-center items-center'}>
                                            <svg viewBox="5.368 7.414 53.9 43.9" xmlns="http://www.w3.org/2000/svg"><path fill="#FFF" d="M41.272 31.81c-4.942-2.641-9.674-5.069-14.511-7.604v15.165c5.09-2.767 10.455-5.301 14.532-7.561h-.021z"/><path fill="#E8E0E0" d="M41.272 31.81c-4.942-2.641-14.511-7.604-14.511-7.604l12.758 8.575c.001 0-2.324 1.289 1.753-.971z"/><path fill="#CD201F" d="M27.691 51.242c-10.265-.189-13.771-.359-15.926-.803-1.458-.295-2.725-.95-3.654-1.9-.718-.719-1.289-1.816-1.732-3.338-.38-1.268-.528-2.323-.739-4.9-.323-5.816-.4-10.571 0-15.884.33-2.934.49-6.417 2.682-8.449 1.035-.951 2.239-1.563 3.591-1.816 2.112-.401 11.11-.718 20.425-.718 9.294 0 18.312.317 20.426.718 1.689.317 3.273 1.267 4.203 2.492 2 3.146 2.035 7.058 2.238 10.118.084 1.458.084 9.737 0 11.195-.316 4.836-.57 6.547-1.288 8.321-.444 1.12-.823 1.711-1.479 2.366a7.085 7.085 0 0 1-3.76 1.922c-8.883.668-16.426.813-24.987.676zM41.294 31.81c-4.942-2.641-9.674-5.09-14.511-7.625v15.166c5.09-2.767 10.456-5.302 14.532-7.562l-.021.021z"/></svg>
                                        </Label>
                                    </Field>
                                    <Field className={'flex gap-2 items-center'}>
                                        <Checkbox
                                            checked={iriamBoolean}
                                            onChange={setIriamBoolean}
                                            className={'group block size-4 rounded border-1 border-black bg-white data-checked:border-gray-500 data-checked:bg-black'}>
                                            {/* Checkmark icon */}
                                            <svg className="stroke-white opacity-0 group-data-checked:opacity-100" viewBox="0 0 14 14" fill="none">
                                                <path d="M3 8L6 11L11 3.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </Checkbox>
                                        <Label className={'size-5.5 justify-center flex items-center'}>
                                            <img
                                                src={iriamLogo.src}
                                            />
                                        </Label>
                                    </Field>
                                </Fieldset>
                                <CancelSaveBtns />
                            </form>
                        </div>
                    </DialogPanel>
                </div>
            </Dialog>
            <Dialog open={hidingDialogIsOpen} onClose={()=>{setHidingDialogIsOpen(false)}} className="relative z-500">
                <div className="fixed inset-0 flex w-screen items-center justify-center p-4 backdrop-brightness-50">
                    <DialogPanel className="max-w-[90vw] space-y-4 rounded-sm bg-white p-12">
                        <DialogTitle className="font-bold">Are you sure you want to hide this stream?</DialogTitle>
                        <div className={'flex gap-4'}>
                            <Button
                                onClick={()=>{setHidingDialogIsOpen(false)}}
                                className={'bg-red-300 cursor-pointer w-20 py-1 rounded-lg border-1 border-black font-semibold'}>
                                Cancel
                            </Button>
                            <Button
                                onClick={()=>{
                                    streamOfFocus!.hidden = true
                                    setHidingDialogIsOpen(false)
                                }}
                                className={'bg-[#cdffd9] cursor-pointer w-20 py-1 rounded-lg border-1 border-black font-semibold'}>
                                Confirm
                            </Button>
                        </div>
                    </DialogPanel>
                </div>
            </Dialog>
        </div>
    )
}

export default ScheduleForm;