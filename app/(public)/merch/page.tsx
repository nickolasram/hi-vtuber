"use client"

import StandardWrapper from "@/app/components/standardizedLayoutComponents/StandardWrapper";
import StandardMainCont from "@/app/components/standardizedLayoutComponents/StandardMainCont";
import StandardLeftCol from "@/app/components/standardizedLayoutComponents/StandardLeftCol";
import Navbar from "@/app/components/Navbar";
import FilterContainer from "@/app/components/FilterContainer";
import data from '@/data.json'
import {useState} from "react";
import {IFilterOptions, IMerchPreview} from "@/types";
import {Radio, RadioGroup, Label, Field, Tab, TabGroup, TabList, TabPanel, TabPanels} from '@headlessui/react'
import MerchPreview from "@/app/components/MerchPreview";
import Footer from "@/app/components/Footer";

const featuredMerch = data.merch[0];
const newMerch = data.merch[1];
const allMerch = [...featuredMerch.merch,...newMerch.merch];
const streamers = data.streamers.map(streamer=>({text:streamer} as IFilterOptions));

const sortOptions = ['Alphabetical (Streamer)', 'Alphabetical (Item)', 'Price (low to high)']

const merchSort=(merchArray:IMerchPreview[], sortSetting:string)=>{
    switch(sortSetting){
        case sortOptions[0]:
            return merchArray.sort((a, b)=>a.streamer.toLowerCase().localeCompare(b.streamer.toLowerCase()));
        case sortOptions[1]:
            return merchArray.sort((a, b)=>a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
        case sortOptions[2]:
            return merchArray.sort((a, b)=>a.price - b.price);
        default:
            return merchArray;
    }
}

const toggleFilter=(toggles:IFilterOptions[], merchArray:IMerchPreview[])=>{
    const simpleFilters =  toggles.map(toggle=>(toggle.text))
    return merchArray.filter(merch => simpleFilters.includes(merch.streamer))
}

const Page=()=>{
    const [sort, setSort] = useState<string>(sortOptions[0]);
    const [toggledStreamers,setToggledStreamers]=useState<IFilterOptions[]>(streamers);
    const [isOpen, setIsOpen]=useState(false);

    const sortAndFilter=(merchArray:IMerchPreview[])=>{
        return merchSort(toggleFilter(toggledStreamers, merchArray), sort)
    }

    const toggleAllStreamers=()=>{
        if (toggledStreamers.length===streamers.length){
            setToggledStreamers([]);
        }
        else {
            setToggledStreamers(streamers);
        }
    }

    return(
        <>
            <Navbar/>
            <StandardWrapper>
                <StandardLeftCol>
                    <FilterContainer
                        category={"Streamers"}
                        options={toggledStreamers}
                        optionPool={streamers}
                        setOptions={setToggledStreamers}
                        toggleAll={toggleAllStreamers}
                    />
                    <div className="mt-5 max-lg:min-w-fit mx-2 max-lg:mr-2 max-lg:px-2 max-lg:h-full lg:mt-4">
                        <p className={'font-bold border-b-4 border-[#cdffd9] max-lg:text-center'}>Sort By</p>
                        <div className={'flex items-center justify-center'}>
                            <button
                                onClick={(e)=> {
                                    e.preventDefault();
                                    setIsOpen(!isOpen);
                                }}
                                className={'lg:hidden cursor-pointer hover:underline border-4 border-t-0 border-[#cdffd9] rounded-b-md px-1 bg-gray-100'}
                            >
                                open filter
                            </button>
                        </div>
                        <div className={`${isOpen?'absolute top-0 left-0 h-screen w-screen flex justify-center items-center z-199  backdrop-brightness-50':'max-lg:hidden'}`}>
                            <div className={`${isOpen?'bg-white w-1/2':'max-lg:hidden'}`}>
                                {isOpen &&
                                    <div className={'flex items-center justify-between px-4 border-b-4 border-[#cdffd9] font-bold'}>
                                        <p>Sort By</p>
                                        <svg
                                            onClick={() => {
                                                setIsOpen(false)
                                            }}
                                            xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                                            stroke="currentColor" className="size-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12"/>
                                        </svg>
                                    </div>
                                }
                                <RadioGroup
                                    value={sort}
                                    onChange={setSort}
                                    aria-label={'sorting options'}
                                    className={'my-1 pl-2'}
                                >
                                    {sortOptions.map((option) => (
                                        <Field key={option} className={'flex items-center gap-2 mb-1'}>
                                            <Radio
                                                value={option}
                                                className={'group flex size-5 items-center justify-center rounded-full border bg-white data-checked:bg-black'}
                                            >
                                                <span className={'invisible size-2 rounded-full bg-white group-data-checked:visible'} />
                                            </Radio>
                                            <Label>{option}</Label>
                                        </Field>
                                    ))}
                                </RadioGroup>
                            </div>
                        </div>
                    </div>


                </StandardLeftCol>
                <StandardMainCont>
                    <TabGroup className={'w-full'}>
                        <TabList  className={'flex gap-5 lg:mb-4 '}>
                            <Tab
                                key={"Featured"}
                                className="rounded-full cursor-pointer text-2xl px-3 py-1 font-semibold text-gray-500 data-selected:text-black focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-white/5 data-selected:bg-[#CDFFD9]"
                            >
                                Featured
                            </Tab>
                            <Tab
                                key={"New"}
                                className="rounded-full cursor-pointer text-2xl px-3 py-1 font-semibold text-gray-500 data-selected:text-black focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-white/5 data-selected:bg-[#CDFFD9]"
                            >
                                New
                            </Tab>
                            <Tab
                                key={"All"}
                                className="rounded-full cursor-pointer text-2xl px-3 py-1 font-semibold text-gray-500 data-selected:text-black focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-white/5 data-selected:bg-[#CDFFD9]"
                            >
                                All
                            </Tab>
                        </TabList>
                        <div className={'flex flex-col lg:flex-row w-full gap-5'}>
                            <TabPanels className={'mt-3'}>
                                <TabPanel key={"Featured"} className={'grid max-w-screen lg:grid-cols-[repeat(4,1fr)] md:grid-cols-[repeat(3,1fr)] grid-cols-[repeat(2,1fr)] gap-5'}>
                                    { sortAndFilter(featuredMerch.merch).map((merch, i)=>(
                                        <MerchPreview merch={merch} key={i}/>
                                    ))
                                    }
                                </TabPanel>
                                <TabPanel key={"New"} className={'grid max-w-screen lg:grid-cols-[repeat(4,1fr)] md:grid-cols-[repeat(3,1fr)] grid-cols-[repeat(2,1fr)] gap-5'}>
                                    { sortAndFilter(newMerch.merch).map((merch, i)=>(
                                        <MerchPreview merch={merch} key={i}/>
                                    ))
                                    }
                                </TabPanel>
                                <TabPanel key={"All"} className={'grid max-w-screen lg:grid-cols-[repeat(4,1fr)] md:grid-cols-[repeat(3,1fr)] grid-cols-[repeat(2,1fr)] gap-5'}>
                                    { sortAndFilter(allMerch).map((merch, i)=>(
                                        <MerchPreview merch={merch} key={i}/>
                                    ))
                                    }
                                </TabPanel>
                            </TabPanels>
                        </div>
                    </TabGroup>
                </StandardMainCont>
            </StandardWrapper>
            <Footer/>
        </>
    )
}

export default Page;