"use client"

import Navbar from "@/app/components/Navbar";
import StandardWrapper from "@/app/components/standardizedLayoutComponents/StandardWrapper";
import StandardLeftCol from "@/app/components/standardizedLayoutComponents/StandardLeftCol";
import FilterContainer from "@/app/components/FilterContainer";
import data from '@/data.json'
import {IFilterOptions} from "@/types";
import StandardMainCont from "@/app/components/standardizedLayoutComponents/StandardMainCont";
import {useState} from "react";
import SchedulePreviewDay from "@/app/components/SchedulePreviewDay";
import Calendar from "react-calendar";
import Footer from "@/app/components/Footer";

const streamers = data.streamers.map((streamer) =>{
    return ({text: streamer} as IFilterOptions)
})
const platforms:IFilterOptions[] = [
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
const schedule = data.schedule;

const generateWeekDates=(offset:number)=>{
    const calculatedDate = new Date();
    calculatedDate.setDate(calculatedDate.getDate()+offset);
    calculatedDate.setHours(12);
    const dayOfWeek = calculatedDate.getDay();
    calculatedDate.setDate(calculatedDate.getDate() - dayOfWeek);
    const dates = [calculatedDate.toISOString().split('T')[0]]
    for (let i = 0; i < 6; i++){
        calculatedDate.setDate(calculatedDate.getDate() + 1);
        dates.push(calculatedDate.toISOString().split('T')[0]);
    }
    return dates;
}

const Page=()=>{
    const [offset,setOffset]=useState(0);
    const [toggledStreamers, setToggledStreamers]=useState<IFilterOptions[]>(streamers);
    const [toggledPlatforms,setToggledPlatforms]=useState<IFilterOptions[]>(platforms)

    return(
        <>
            <Navbar/>
            <StandardWrapper>
                <StandardLeftCol>
                    <FilterContainer category={'Platforms'} options={toggledPlatforms} optionPool={platforms} setOptions={setToggledPlatforms}/>
                    <FilterContainer category={'Streamers'} options={toggledStreamers} optionPool={streamers} setOptions={setToggledStreamers} />
                    <p className={'ml-2 my-2 text-gray-800 max-lg:my-auto'}>Reset Filters</p>
                </StandardLeftCol>
                <StandardMainCont>
                    <div className={'justify-between px-4 flex gap-4 w-full bg-[#94b9ff] py-2'}>
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                setOffset(offset-7);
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
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                setOffset(offset+7)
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
                    <div className={'grid lg:grid-cols-[repeat(4,1fr)] grid-cols-[repeat(1,1fr)] shadow-sm shadow-gray-500'}>
                        {
                            generateWeekDates(offset).map((date,index)=>(
                                // <div key={index} className={'w-full lg:h-70 h-min even:bg-gray-100 nth-5:bg-gray-100 nth-6:bg-white nth-7:bg-gray-100'}>
                                //     <p className={'mx-1 text-center text-lg font-bold border-b-1 border-gray-500 mb-2 grow-0'}>{date}</p>
                                // </div>
                                <SchedulePreviewDay day={date} streamers={toggledStreamers} platforms={toggledPlatforms} key={index}/>
                            ))
                        }
                    </div>
                </StandardMainCont>
            </StandardWrapper>
            <Footer />
        </>
    )
}
export default Page;