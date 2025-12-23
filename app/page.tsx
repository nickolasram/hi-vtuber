"use client"

import cookyProfile from '@/public/images/cooky_wip.png'
import sil1 from '@/public/images/sil1.png'
import sil2 from '@/public/images/sil2.png'
import sil3 from '@/public/images/sil3.png'
import sil4 from '@/public/images/sil4.png'
import sil5 from '@/public/images/sil5.png'
import sil6 from '@/public/images/sil6.png'
import sil7 from '@/public/images/sil7.png'
import sil8 from '@/public/images/sil8.png'
import sil9 from '@/public/images/sil9.png'
import sil10 from '@/public/images/sil10.png'
import sil11 from '@/public/images/sil11.png'
import sil12 from '@/public/images/sil12.png'
import {Nunito} from "next/font/google";
import data from '@/data.json'
import {IArticle, IFilterOptions, IMerchCategory} from "@/types";
import NewsPreview from "@/app/components/NewsPreview";
import SchedulePreviewDay from "@/app/components/SchedulePreviewDay";
import {useRef, useState} from "react";
import {Checkbox, Label, Field, Tab, TabGroup, TabList, TabPanel, TabPanels} from '@headlessui/react'
import {platformToggles} from "@/types";
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import MerchPreview from "@/app/components/MerchPreview";
import cookyBp from "@/public/images/cooky_bp.png"
import cookyPoster from '@/public/images/cookyPoster.png'
import cookySweater from '@/public/images/cookySweater.png'
import kofiLogo from '@/public/images/kofiLogo.png'
import SocialLinksBlock from "@/app/components/SocialLinksBlock";
import itashiBannerPic from "@/public/images/itashiBanner.png"
import FullLogo from "@/app/components/FullLogo";
import HeaderNav from "@/app/components/homeComponents/headerNav";


const newsArticles: IArticle[] = data.news;
const merchInfo: IMerchCategory[] = data.merch;
const streamers = data.streamers;
const scheduleStreamerOptions: IFilterOptions[] = streamers.map(a=>({text: a}))
const schedulePlatformOptions:IFilterOptions[] = [
    {
        icon: "iriam",
        text:"iriam"
    },
    {
        icon: "youtube",
        text:"youtube"
    },
    {
        icon: "twitch",
        text:"twitch"
    }
]

const nunito = Nunito(
    {
        subsets: ['latin'],
        weight: ['200', '300', '400', '500', '600', '700', '800', '900']
    }
);

const sources = [
    cookyProfile.src,
    sil1.src,
    sil3.src,
    sil8.src,
    sil5.src,
    sil11.src,
    sil2.src,
    sil9.src,
    sil4.src,
    sil7.src,
    sil6.src,
    sil10.src,
    sil12.src
]

const MemberProfPic=({src}:{src: string})=>{
    return (
        <div  className={'lg:w-[260px] w-[160px]'}>
            <div className={'cursor-pointer  transition-all w-[200px] h-[200px] lg:w-[300px] lg:h-[300px] flex justify-center items-center max-lg:[clip-path:path("M50_0H200l-50_200H0Z")] lg:[clip-path:path("M50_0H300l-50_300H0Z")] bg-gray-400'}>
                <div
                    className={'w-[200px] h-[200px] lg:w-[300px] lg:h-[300px] bg-white max-lg:[clip-path:path("M50_0H200l-50_200H0Z")] lg:[clip-path:path("M50_0H300l-50_300H0Z")]  hover:scale-125 '}
                >
                    <img
                        src={src}
                        alt={'banner image'}
                        className='w-[200px] h-[200px] lg:w-[300px] lg:h-[300px]'
                    />
                </div>
            </div>
        </div>)
}

const Header2=({text}:{text: string})=>{
    return (<p className={'z-9 relative mb-2 font-extrabold text-black text-5xl ml-[30px]  pt-12'}>{text}</p>)
}

function getDisplayedDates(offset:number){
    const dateArray = [];
    let currentDate = new Date();
    currentDate.setDate(currentDate.getDate() + offset);
    currentDate.setHours(12);
    for (let i = offset; i < offset+3; i++) {
        dateArray.push(new Date (currentDate).toISOString().split('T')[0]);
        const date = new Date(currentDate);
        date.setDate(date.getDate() + 1);
        currentDate = date;
    }
    return dateArray;
}

function getNewDates(newDate:string){
    const dateArray = [];
    let currentDate = new Date(newDate);
    currentDate.setDate(currentDate.getDate());
    currentDate.setHours(12);
    for (let i = 0; i < 3; i++) {
        dateArray.push(new Date (currentDate).toISOString().split('T')[0]);
        const date = new Date(currentDate);
        date.setDate(date.getDate() + 1);
        currentDate = date;
    }
    return dateArray;
}

export default function Home() {
    const [displayedDates, setDisplayedDates] = useState<string[]>(getDisplayedDates(0))
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [calendarValue, setCalendarValue] = useState<string>(new Date ().toISOString())
    const [filterIsOpen, setFilterIsOpen] = useState<boolean>(false)
    const [toggledStreamers, setToggledStreamers] = useState<IFilterOptions[]>(scheduleStreamerOptions)
    const [platformFilterIsOpen, setPlatformFilterIsOpen] = useState<boolean>(false)
    const [toggledPlatforms, setToggledPlatforms] = useState<IFilterOptions[]>(schedulePlatformOptions)
    const offsetRef = useRef<number>(0)
  return (
    <div className={`${nunito.className} bg-white pb-30`}>
      <HeaderNav />
      <div className={`grid grid-rows-1 grid-cols-1`}>
        <div
            className="row-start-1 overflow-x-hidden w-full xxxx row-span-1 col-start-1 col-span-1 flex group overflow-y-hidden">
            <div className={'infinite-scroll flex group-hover:animate-[paused]'}>
              { sources.map((item, i) => {
                  return (
                      <MemberProfPic src={item} key={i} />
                  )
              })
              }
          </div>
          <div className={'infinite-scroll flex group-hover:animate-[paused]'}>
              { sources.map((item, i) => {
                  return (
                      <MemberProfPic src={item} key={i} />
                  )
              })
              }
          </div>
        </div>
      </div>
      <div className={'h-14 bg-gray-950 flex items-center justify-center'}>
          <p className={'lg:text-2xl text-xl text-center text-white'}>Presenting the excellency of Hawaiian vtubers to the globe!</p>
      </div>
        <div className={'lg:pt-12 pt-0 w-full bg-[url(assets/img/hibg2.png)] bg-contain'} id={'about'}>
            <Header2 text={'ABOUT'}/>
                <div className={'overflow-x-hidden flex items-center justify-center'}>
                    <p className={'text-black text-center lg:text-2xl text-xl lg:max-w-2/3 max-w-9/10'}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec et lorem faucibus, tempus ante eget, rhoncus felis. Nulla vitae ultrices felis. Integer suscipit augue a nunc sodales mattis nec a elit. Duis ac neque dictum, molestie risus at, iaculis ante. Aenean suscipit scelerisque mauris, eget pharetra elit iaculis ac. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.</p>
                </div>
            <Header2 text={'NEWS'} />
            <div className={'flex w-9/10 items-center mx-auto justify-center '}>
                <div className={'flex news-border flex-col lg:flex-row  justify-center lg:gap-1 lg:px-1'}>
                    { newsArticles.slice(0,4).map((article, i) => (
                        <NewsPreview article={article} key={i} />
                    ))
                    }
                    <div className={'h-4 lg:hidden block bg-white w-full'}></div>
                    <div className={'lg:h-100 w-88 lg:w-48 bg-[#95b9ff] px-1 flex flex-col justify-between pt-2 group cursor-pointer gap-2'}>
                        <p className={'text-3xl hidden lg:block'}>Don&#39;t Miss Any of This Exciting <b>HI! VTuber Expo</b> News!</p>
                            <div className={'flex overflow-x-hidden gap-1  text-xl [mask-image:_linear-gradient(to_right,transparent_0,_black_8px,_black_calc(100%-8px),transparent_100%)]'}>
                                <div className={'flex infinite-reverse-scroll text-nowrap w-min gap-1'}>
                                    { newsArticles.slice(4).map((article, i) => (
                                        <p key={i}>{article.headline} &#x2022;</p>
                                    ))
                                    }
                                </div>
                                <div className={'flex infinite-reverse-scroll text-nowrap w-min gap-1'}>
                                    { newsArticles.slice(4).map((article, i) => (
                                        <p key={i}>{article.headline} &#x2022;</p>
                                    ))
                                    }
                                </div>
                            </div>
                        <p className={'text-2xl lg:text-3xl text-center lg:text-left'}>Read All of Our News
                            <span className={'group-hover:underline'}> Here
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5"
                                 stroke="white" className="size-7 inline">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5"/>
                            </svg>
                        </span>
                        </p>
                    </div>
                </div>
            </div>
            {/*<ItashiBanner />*/}
            <img src={itashiBannerPic.src} className={'w-full mt-15'} alt={'ad'} />
            <Header2 text={'SCHEDULE'} />
            <div className={'flex flex-col w-full items-center justify-center lg:px-[167px] px-5'}>
                <div className={'w-full flex'}>
                    <div className={'w-full flex gap-12 text-black justify-around bg-[#94b9ff] py-2'}>
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                setDisplayedDates(getDisplayedDates(offsetRef.current-3))
                                offsetRef.current = offsetRef.current-3
                            }}
                            className={'hidden lg:inline cursor-pointer rounded-md p-1 bg-[#cdffd9]'}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox={`0 0 72 24`}
                                className="h-6 w-18"
                                fill="black"
                                stroke={"white"}
                                strokeWidth={2.5}
                                strokeLinejoin={'round'}
                                strokeLinecap={'round'}
                                paintOrder={'stroke'}
                            >
                                <text
                                    textAnchor={'end'}
                                    x={70}
                                    fontSize={19}
                                    y={19}
                                >
                                    Prev
                                </text>
                                <path
                                    d={'M1.5 12L15.5 21.5V2.5Z'}
                                />
                            </svg>
                        </button>
                        <div className={'flex gap-5'}>
                            <div
                                className={'relative'}
                            >
                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setFilterIsOpen(!filterIsOpen);
                                    }}
                                    className={'gap-1 cursor-pointer rounded-md p-1 bg-[#cdffd9]  flex items-center'}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox={`0 0 70 24`}
                                        className="h-6"
                                        fill="black"
                                        stroke={"white"}
                                        strokeWidth={2.5}
                                        strokeLinejoin={'round'}
                                        strokeLinecap={'round'}
                                        paintOrder={'stroke'}
                                    >
                                        <text
                                            textAnchor={'start'}
                                            x={2}
                                            fontSize={15}
                                            y={17}
                                        >
                                            Streamers
                                        </text>
                                    </svg>

                                    {
                                        !filterIsOpen &&
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
                                             className="size-5"
                                             stroke={'white'}
                                             strokeWidth={2.5}
                                             paintOrder={'stroke'}
                                             strokeLinejoin={'round'}
                                             strokeLinecap={'round'}
                                        >
                                            <path fillRule="evenodd"
                                                  d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z"
                                                  clipRule="evenodd"/>
                                        </svg>
                                    }
                                    {filterIsOpen &&
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                             strokeWidth="1.5" stroke="currentColor" className="size-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12"/>
                                        </svg>

                                    }
                                </button>
                                {
                                    filterIsOpen &&
                                    <div
                                        className={'bg-white filter-wrap z-97 absolute top-[105%] left-0 border-1 border-gray-500 p-2'}>
                                        {
                                            scheduleStreamerOptions.map((streamer, index) => (
                                                <Field className={'flex items-center gap-1 cursor-pointer'} key={index}>
                                                    <Checkbox
                                                        onChange={(e) => {
                                                            if (e) {
                                                                setToggledStreamers([...toggledStreamers, streamer]);
                                                            } else {
                                                                setToggledStreamers(toggledStreamers.filter(string=>string!=streamer));
                                                            }
                                                        }
                                                        }
                                                        checked={toggledStreamers.includes(streamer)}
                                                        className="group block size-4 rounded border-1 border-black bg-white data-checked:border-gray-500 data-checked:bg-black"
                                                    >
                                                        {/* Checkmark icon */}
                                                        <svg className="stroke-white opacity-0 group-data-checked:opacity-100" viewBox="0 0 14 14" fill="none">
                                                            <path d="M3 8L6 11L11 3.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                    </Checkbox>
                                                    <Label className={'text-nowrap'}>{streamer.text}</Label>
                                                </Field>
                                            ))
                                        }
                                    </div>
                                }
                            </div>
                            <div className={'relative'}>
                                <button
                                    onClick={(e)=>{
                                        e.preventDefault();
                                        setPlatformFilterIsOpen(!platformFilterIsOpen);
                                    }}
                                    className={'rounded-md p-1 bg-[#cdffd9] flex items-center justify-center'}
                                >
                                    <div className="flex items-center gap-1 cursor-pointer">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox={`0 0 70 24`}
                                            className="h-6"
                                            fill="black"
                                            stroke={"white"}
                                            strokeWidth={1.5}
                                            strokeLinejoin={'round'}
                                            strokeLinecap={'round'}
                                            paintOrder={'stroke'}
                                        >
                                            <text
                                                textAnchor={'start'}
                                                x={2}
                                                fontSize={15}
                                                y={17}
                                            >
                                                Platforms
                                            </text>
                                        </svg>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
                                             className="size-5"
                                             strokeWidth={1.5}
                                             stroke={'white'}
                                             paintOrder={'stroke'}
                                        >
                                            <path fillRule="evenodd"
                                                  d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm14.024-.983a1.125 1.125 0 0 1 0 1.966l-5.603 3.113A1.125 1.125 0 0 1 9 15.113V8.887c0-.857.921-1.4 1.671-.983l5.603 3.113Z"
                                                  clipRule="evenodd"/>
                                        </svg>
                                    </div>
                                </button>
                                { platformFilterIsOpen &&
                                    <div className={'bg-white z-98 absolute top-[105%] left-0 border-1 border-gray-500 p-2 flex flex-col  gap-[10px]'}>
                                        <Field className={'flex items-center gap-1 cursor-pointer'}>
                                            <Checkbox
                                                onChange={(e) => {
                                                    if (e) {
                                                        setToggledPlatforms([...toggledPlatforms, {text:'twitch',icon:'twitch'}])
                                                    } else {
                                                        setToggledPlatforms(toggledPlatforms.filter(item=>item.text!='twitch'))
                                                    }
                                                }
                                                }
                                                checked={!!toggledPlatforms.find(obj=>(obj.text=='twitch'))}
                                                className="group block size-4 rounded border-1 border-black bg-white data-checked:border-gray-500 data-checked:bg-black"
                                            >
                                                {/* Checkmark icon */}
                                                <svg className="stroke-white opacity-0 group-data-checked:opacity-100" viewBox="0 0 14 14" fill="none">
                                                    <path d="M3 8L6 11L11 3.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </Checkbox>
                                            <Label className={'text-nowrap'}>Twitch</Label>
                                        </Field>
                                        <Field className={'flex items-center gap-1 cursor-pointer'}>
                                            <Checkbox
                                                onChange={(e) => {
                                                    if (e) {
                                                        setToggledPlatforms([...toggledPlatforms, {text:'youtube',icon:'youtube'}])
                                                    } else {
                                                        setToggledPlatforms(toggledPlatforms.filter(item=>item.text!='youtube'))
                                                    }
                                                }
                                                }
                                                checked={!!toggledPlatforms.find(obj=>(obj.text=='youtube'))}
                                                className="group block size-4 rounded border-1 border-black bg-white data-checked:border-gray-500 data-checked:bg-black"
                                            >
                                                {/* Checkmark icon */}
                                                <svg className="stroke-white opacity-0 group-data-checked:opacity-100" viewBox="0 0 14 14" fill="none">
                                                    <path d="M3 8L6 11L11 3.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </Checkbox>
                                            <Label className={'text-nowrap'}>Youtube</Label>
                                        </Field>
                                        <Field className={'flex items-center gap-1 cursor-pointer'}>
                                            <Checkbox
                                                onChange={(e) => {
                                                    if (e) {
                                                        setToggledPlatforms([...toggledPlatforms, {text:'iriam',icon:'iriam'}])
                                                    } else {
                                                        setToggledPlatforms(toggledPlatforms.filter(item=>item.text!='iriam'))
                                                    }
                                                }
                                                }
                                                checked={!!toggledPlatforms.find(obj=>(obj.text=='iriam'))}
                                                className="group block size-4 rounded border-1 border-black bg-white data-checked:border-gray-500 data-checked:bg-black"
                                            >
                                                {/* Checkmark icon */}
                                                <svg className="stroke-white opacity-0 group-data-checked:opacity-100" viewBox="0 0 14 14" fill="none">
                                                    <path d="M3 8L6 11L11 3.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </Checkbox>
                                            <Label className={'text-nowrap'}>Iriam</Label>
                                        </Field>
                                    </div>
                                }
                            </div>
                            <div
                                className={'relative'}
                            >
                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setIsOpen(!isOpen);
                                    }}
                                    className={'gap-1 items-center cursor-pointer rounded-md p-1 bg-[#cdffd9]  flex'}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox={`0 0 50 24`}
                                        className="h-6"
                                        fill="black"
                                        stroke={"white"}
                                        strokeWidth={1.5}
                                        strokeLinejoin={'round'}
                                        strokeLinecap={'round'}
                                        paintOrder={'stroke'}
                                    >
                                        <text
                                            textAnchor={'start'}
                                            x={2}
                                            fontSize={15}
                                            y={17}
                                        >
                                            Date
                                        </text>
                                    </svg>
                                    {
                                        !isOpen &&
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
                                             className="size-5"
                                             strokeWidth={3}
                                             stroke={'white'}
                                             paintOrder={'stroke'}>
                                            <path fillRule="evenodd"
                                                  d="M6.75 2.25A.75.75 0 0 1 7.5 3v1.5h9V3A.75.75 0 0 1 18 3v1.5h.75a3 3 0 0 1 3 3v11.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3H6V3a.75.75 0 0 1 .75-.75Zm13.5 9a1.5 1.5 0 0 0-1.5-1.5H5.25a1.5 1.5 0 0 0-1.5 1.5v7.5a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5v-7.5Z"
                                                  clipRule="evenodd"/>
                                        </svg>
                                    }
                                    {isOpen &&
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                             strokeWidth="1.5" stroke="currentColor" className="size-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12"/>
                                        </svg>

                                    }
                                </button>
                                {
                                    isOpen &&
                                    <Calendar
                                        defaultValue={new Date(calendarValue)}
                                        onClickDay={(value) => {
                                            setCalendarValue(value.toISOString().split('T')[0])
                                            setIsOpen(false)
                                            offsetRef.current = 0;
                                            setDisplayedDates(getNewDates(value.toDateString()))
                                        }
                                        }
                                        className={'absolute top-[105%] left-0 z-99'}
                                    />
                                }
                            </div>
                        </div>
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                setDisplayedDates(getDisplayedDates(offsetRef.current + 3))
                                offsetRef.current = offsetRef.current + 3
                            }}
                            className={'hidden lg:inline cursor-pointer rounded-md p-1 bg-[#cdffd9]'}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox={`0 0 72 24`}
                                className="h-6 w-18"
                                fill="black"
                                stroke={"white"}
                                strokeWidth={1.5}
                                strokeLinejoin={'round'}
                                strokeLinecap={'round'}
                                paintOrder={'stroke'}
                            >
                                <text
                                    textAnchor={'start'}
                                    x={2}
                                    fontSize={19}
                                    y={19}
                                >
                                    Next
                                </text>
                                <path
                                    d={'M70.5 12L56.5 21.5V2.5Z'}
                                />
                            </svg>
                        </button>
                    </div>
                </div>
                <div className={'overflow-y-scroll h-100 lg:h-min lg:overflow-y-hidden flex flex-col lg:flex-row items-center justify-center gap-1 shadow-gray-500 shadow-sm w-full  lg:mx-[167px]'}>
                    {
                        displayedDates.map((date, i) => (
                            <SchedulePreviewDay key={i} day={date} streamers={toggledStreamers} platforms={toggledPlatforms}/>
                        ))
                    }
                </div>
                <div className={'w-full flex text-black justify-around bg-[#94b9ff] py-2 lg:hidden'}>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            setDisplayedDates(getDisplayedDates(offsetRef.current-3))
                            offsetRef.current = offsetRef.current-3
                        }}
                        className={'cursor-pointer rounded-md p-1 bg-[#cdffd9]'}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox={`0 0 72 24`}
                            className="h-6 w-18"
                            fill="black"
                            stroke={"white"}
                            strokeWidth={2.5}
                            strokeLinejoin={'round'}
                            strokeLinecap={'round'}
                            paintOrder={'stroke'}
                        >
                            <text
                                textAnchor={'end'}
                                x={70}
                                fontSize={19}
                                y={19}
                            >
                                Prev
                            </text>
                            <path
                                d={'M1.5 12L15.5 21.5V2.5Z'}
                            />
                        </svg>
                    </button>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox={`0 0 95 24`}
                        className="h-7"
                        fill="black"
                        stroke={"white"}
                        strokeWidth={1.5}
                        strokeLinejoin={'round'}
                        strokeLinecap={'round'}
                        paintOrder={'stroke'}
                    >
                        <text
                            textAnchor={'start'}
                            textDecoration={'underline'}
                            x={1}
                            fontSize={15}
                            y={18}
                        >
                            Full Schedule
                        </text>
                    </svg>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            setDisplayedDates(getDisplayedDates(offsetRef.current + 3))
                            offsetRef.current = offsetRef.current + 3
                        }}
                        className={'cursor-pointer rounded-md p-1 bg-[#cdffd9]'}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox={`0 0 72 24`}
                            className="h-6 w-18"
                            fill="black"
                            stroke={"white"}
                            strokeWidth={1.5}
                            strokeLinejoin={'round'}
                            strokeLinecap={'round'}
                            paintOrder={'stroke'}
                        >
                            <text
                                textAnchor={'start'}
                                x={2}
                                fontSize={19}
                                y={19}
                            >
                                Next
                            </text>
                            <path
                                d={'M70.5 12L56.5 21.5V2.5Z'}
                            />
                        </svg>
                    </button>
                </div>
                <div className={'items-center justify-end w-full mx-[167px] hidden lg:flex'}>
                    <div className={'flex items-center hover:scale-105 cursor-pointer group mt-1'}>
                        <p className={'group-hover:underline text-black'}>View Our Full Schedule</p>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                             stroke="black" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5"/>
                        </svg>
                    </div>
                </div>
            </div>
            <Header2 text={'MERCH'} />
            <div className={'lg:px-[167px] w-screen'}>
                <div className={'flex items-center gap-5 w-screen px-4'}>
                    <TabGroup className={'text-black w-full'}>
                        <TabList className={'flex gap-5 lg:mb-4 '}>
                            {
                                merchInfo.map(({category})=>(
                                    <Tab
                                        key={category}
                                        className="rounded-full cursor-pointer text-2xl px-3 py-1 font-semibold text-gray-500 data-selected:text-black focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-white/5 data-selected:bg-[#CDFFD9]"
                                    >
                                        {category}
                                    </Tab>
                                ))
                            }
                        </TabList>
                        <div className={'flex flex-col lg:flex-row w-full gap-5'}>
                            <TabPanels className={'mt-3'}>
                                { merchInfo.map(({category, merch})=>(
                                    <TabPanel key={category} className={'grid max-w-screen lg:grid-cols-[repeat(4,1fr)] grid-cols-[repeat(2,1fr)] gap-5'}>
                                        { merch.map((merch, i)=>(
                                            <MerchPreview merch={merch} key={i}/>
                                        ))
                                        }
                                    </TabPanel>
                                ))
                                }
                            </TabPanels>
                            <div className={'lg:w-50 w-full flex flex-col justify-between min-h-min lg:min-h-full bg-[url(assets/img/hi-store-preview.png)] bg-cover lg:mt-4'}>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="black"
                                    stroke={"white"}
                                    strokeWidth={2.5}
                                    paintOrder={'stroke'}
                                    className="h-55 w-50 lg:block hidden"
                                    viewBox="0 0 50 55"
                                    fontSize={8}
                                    strokeLinecap={'round'}
                                    strokeLinejoin={'round'}
                                >
                                    <text x={2} y={10}>
                                        Show Off
                                    </text>
                                    <text x={2} y={20} >
                                        Your Oshi
                                    </text>
                                    <text x={2} y={30} >
                                        and Support
                                    </text>
                                    <text x={2} y={40} >
                                        our Amazing
                                    </text>
                                    <text x={2} y={50} >
                                        VTubers!
                                    </text>
                                </svg>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-25 lg:w-50 w-full lg:mt-0 mt-2"
                                    viewBox={"0 0 50 25"}
                                >
                                    <image
                                        // width={25}
                                        height={25}
                                        x={12.5}
                                        y={0}
                                        href={cookyBp.src}
                                    />
                                    <image
                                        height={25}
                                        x={-20}
                                        y={0}
                                        href={cookySweater.src}
                                    />
                                    <image
                                        height={25}
                                        x={40}
                                        y={0}
                                        href={cookyPoster.src}
                                    />
                                </svg>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="black"
                                    stroke={"white"}
                                    strokeWidth={2.5}
                                    paintOrder={'stroke'}
                                    className="h-45 w-50 hidden lg:block"
                                    viewBox="0 0 50 45"
                                    fontSize={8}
                                    strokeLinecap={'round'}
                                    strokeLinejoin={'round'}
                                >
                                    <text x={2} y={10}>
                                        Check Out
                                    </text>
                                    <text x={2} y={20} >
                                        the Rest
                                    </text>
                                    <text x={2} y={30} >
                                        of our
                                    </text>
                                    <text x={2} y={40} >
                                        Merch
                                    </text>
                                    <path
                                        fill={'none'}
                                        strokeWidth={2}
                                        d={'M28 41l3 -3l-3 -3'}
                                    />
                                </svg>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="black"
                                    stroke={"white"}
                                    strokeWidth={1.5}
                                    paintOrder={'stroke'}
                                    className="w-full lg:hidden"
                                    viewBox="0 0 100 15"
                                    fontSize={6}
                                    strokeLinecap={'round'}
                                    strokeLinejoin={'round'}
                                >
                                    <text x={3} y={10}>
                                        Check Out the Rest of our Merch
                                    </text>
                                    <path
                                        fill={'none'}
                                        strokeWidth={2}
                                        d={'M93 11.5l3 -3l-3 -3'}
                                    />
                                </svg>
                            </div>
                        </div>
                    </TabGroup>
                </div>
            </div>
            <Header2 text={'SUPPORT'} />
            <div className={'lg:px-[167px] px-4 overflow-x-scroll w-full flex gap-5'}>
                <div className={'w-50 h-40 rounded-sm flex shadow-gray-500 shadow-md'}>
                    <div className={'w-30 h-full'}>
                        <img src={cookyProfile.src} className={'h-full object-cover'} alt={'cooky pfp'} />
                    </div>
                    <div className={'w-20 h-full p-2 flex flex-col justify-around items-center bg-[#FF98D6]'}>
                        <svg width="50px" height="50px" className={'rounded-full p-1 bg-white'} viewBox="0 0 596 596" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path  d="M421.278 263.803C419.233 267.944 416.539 271.687 413.304 274.97L306.268 384.674C304.41 387.267 301.216 388.898 297.709 388.898C294.202 388.898 290.986 387.267 288.92 384.402L182.072 274.949C181.55 274.447 180.987 273.841 180.465 273.234C169.275 260.666 167.125 242.515 175.016 227.04L287.959 5.33253C290.151 1.92389 293.742 0 297.709 0C301.675 0 305.245 1.90298 307.333 5.1025L363.94 116.239L420.548 227.375C426.498 239.023 426.769 252.657 421.278 263.803ZM301.133 455.983L19.1291 168.759L18.2314 167.839C16.1438 166.166 13.7429 165.308 11.1542 165.308C7.37552 165.455 4.05611 167.107 2.01019 169.825C0.0895236 172.376 -0.474149 175.681 0.402675 179.194L82.4693 462.11C84.4317 468.865 87.605 475.138 91.9682 480.701C92.4901 481.412 93.0747 482.102 93.6383 482.771C103.388 494.085 118.085 500.295 133.325 500.295C139.233 500.295 145.225 499.375 151.029 497.41C193.283 483.399 237.521 475.536 282.615 474.093C286.435 473.8 290.235 473.57 294.014 473.382C297.145 473.215 300.047 471.709 301.926 469.262C303.784 466.878 304.494 463.867 303.93 460.96C303.575 459.225 302.636 457.552 301.153 456.004L301.133 455.983ZM590.443 167.086C586.873 164.639 582.322 164.785 577.562 167.63L576.393 168.341L333.909 415.749C329.88 419.848 329.859 426.288 333.867 430.387L376.122 473.675C381.132 478.819 387.562 482.332 394.765 483.859C413.93 487.895 432.949 493.206 451.32 499.626C455.579 501.111 460.026 501.843 464.493 501.843C470.026 501.843 475.558 500.714 480.84 498.455C489.942 494.733 497.813 488.857 503.596 481.433C507.917 475.891 511.132 469.618 513.115 462.8L595.203 179.758C595.537 178.441 595.662 177.123 595.558 175.994C595.558 172.397 593.637 169.052 590.443 167.044V167.086Z" fill="url(#paint0_linear_219_1377)"/>
                            <defs>
                                <linearGradient id="paint0_linear_219_1377" x1="87.4883" y1="501.843" x2="481.439" y2="105.247" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#4CA6FF"/>
                                    <stop offset="0.276959" stopColor="#4D4DFF"/>
                                    <stop offset="0.491704" stopColor="#990AFF"/>
                                    <stop offset="0.642891" stopColor="#D21EB4"/>
                                    <stop offset="1" stopColor="#FFC400"/>
                                </linearGradient>
                            </defs>
                        </svg>
                        <img src={kofiLogo.src} className={'h-[50px] w-[50px] rounded full'}/>
                    </div>
                </div>
                <div className={'w-50 h-40 rounded-sm flex shadow-gray-500 shadow-md'}>
                    <div className={'w-30 h-full'}>
                        <img src={sil8.src} className={'h-full object-cover'} alt={'cooky pfp'} />
                    </div>
                    <div className={'w-20 h-full p-2 flex flex-col justify-around items-center bg-orange-200'}>
                        <img src={kofiLogo.src} className={'h-[50px] w-[50px] rounded full'}/>
                    </div>
                </div>
                <div className={'w-50 h-40 rounded-sm flex shadow-gray-500 shadow-md'}>
                    <div className={'w-30 h-full'}>
                        <img src={sil3.src} className={'h-full object-cover'} alt={'cooky pfp'} />
                    </div>
                    <div className={'w-20 h-full p-2 flex flex-col justify-around items-center bg-blue-900'}>
                        <svg width="50px" height="50px" className={'rounded-full p-1 bg-white'} viewBox="0 0 596 596" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path  d="M421.278 263.803C419.233 267.944 416.539 271.687 413.304 274.97L306.268 384.674C304.41 387.267 301.216 388.898 297.709 388.898C294.202 388.898 290.986 387.267 288.92 384.402L182.072 274.949C181.55 274.447 180.987 273.841 180.465 273.234C169.275 260.666 167.125 242.515 175.016 227.04L287.959 5.33253C290.151 1.92389 293.742 0 297.709 0C301.675 0 305.245 1.90298 307.333 5.1025L363.94 116.239L420.548 227.375C426.498 239.023 426.769 252.657 421.278 263.803ZM301.133 455.983L19.1291 168.759L18.2314 167.839C16.1438 166.166 13.7429 165.308 11.1542 165.308C7.37552 165.455 4.05611 167.107 2.01019 169.825C0.0895236 172.376 -0.474149 175.681 0.402675 179.194L82.4693 462.11C84.4317 468.865 87.605 475.138 91.9682 480.701C92.4901 481.412 93.0747 482.102 93.6383 482.771C103.388 494.085 118.085 500.295 133.325 500.295C139.233 500.295 145.225 499.375 151.029 497.41C193.283 483.399 237.521 475.536 282.615 474.093C286.435 473.8 290.235 473.57 294.014 473.382C297.145 473.215 300.047 471.709 301.926 469.262C303.784 466.878 304.494 463.867 303.93 460.96C303.575 459.225 302.636 457.552 301.153 456.004L301.133 455.983ZM590.443 167.086C586.873 164.639 582.322 164.785 577.562 167.63L576.393 168.341L333.909 415.749C329.88 419.848 329.859 426.288 333.867 430.387L376.122 473.675C381.132 478.819 387.562 482.332 394.765 483.859C413.93 487.895 432.949 493.206 451.32 499.626C455.579 501.111 460.026 501.843 464.493 501.843C470.026 501.843 475.558 500.714 480.84 498.455C489.942 494.733 497.813 488.857 503.596 481.433C507.917 475.891 511.132 469.618 513.115 462.8L595.203 179.758C595.537 178.441 595.662 177.123 595.558 175.994C595.558 172.397 593.637 169.052 590.443 167.044V167.086Z" fill="url(#paint0_linear_219_1377)"/>
                            <defs>
                                <linearGradient id="paint0_linear_219_1377" x1="87.4883" y1="501.843" x2="481.439" y2="105.247" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#4CA6FF"/>
                                    <stop offset="0.276959" stopColor="#4D4DFF"/>
                                    <stop offset="0.491704" stopColor="#990AFF"/>
                                    <stop offset="0.642891" stopColor="#D21EB4"/>
                                    <stop offset="1" stopColor="#FFC400"/>
                                </linearGradient>
                            </defs>
                        </svg>
                        <img src={kofiLogo.src} className={'h-[50px] w-[50px] rounded full'}/>
                    </div>
                </div>
            </div>

            <Header2 text={'CONTACT'} />
            <div className={'w-full lg:px-[167px] pl-4 flex flex-col items-center justify-center text-center text-black lg:text-2xl text-xl'}>
                <p>If you are a VTuber interested in joining <span className={'font-bold'}>HI! Vtuber Expo</span>,</p>
                <p className={'mb-3'}>submit your details via <span className={'text-gray-600 underline'}>this application</span> here!</p>
                <p>For all other inquiries, contact us via email at <span className={'text-gray-600'}>hivtuberexpo@gmail.com</span>!</p>
            </div>
        </div>
    </div>
  );
}
