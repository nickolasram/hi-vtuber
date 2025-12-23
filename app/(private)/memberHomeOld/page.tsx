"use client"

import Navbar from "@/app/components/Navbar";
import StandardWrapper from "@/app/components/standardizedLayoutComponents/StandardWrapper";
import StandardLeftCol from "@/app/components/standardizedLayoutComponents/StandardLeftCol";
import StandardMainCont from "@/app/components/standardizedLayoutComponents/StandardMainCont";
import {TabGroup, TabList, TabPanel, TabPanels, Tab} from "@headlessui/react";
import LinksForm from "@/app/components/LinksForm";
import Footer from "@/app/components/Footer";
import ScheduleForm from "@/app/components/ScheduleForm";
import ProfileForm from "@/app/components/ProfileForm";
import StreamCardForm from "@/app/components/StreamCardForm";
import MerchForm from "@/app/components/MerchForm";
import CreditsForm from "@/app/components/CreditsForm";
import {Suspense, useEffect, useState} from "react";
import Loading from "@/app/components/Loading";

const tabStyle = 'cursor-pointer border-b-1 border-gray-500 w-full text-start data-selected:text-black text-gray-600 disabled:text-gray-400 pl-4 text-xl py-4 font-semibold hover:text-gray-800 disabled:bg-gray-100';

const Page=()=>{
    const [streamerData, setStreamerData]=useState(null);


    const fetchCookyData=async ()=>{
        const response = await fetch('/api/streamerInfo');
        if (response.ok) {
            const data = await response.json();
            setStreamerData(data.data);
            return Promise.resolve();
        } else {
            return Promise.reject();
        }
    }

    useEffect(()=>{
        fetchCookyData();
    },[])


    return(
        <>
            <Navbar />
            {!streamerData &&
                <Loading />
            }
            { streamerData &&
                <TabGroup className={'w-full'}>
                    <StandardWrapper>
                        <StandardLeftCol>
                            <TabList className={'flex flex-col items-start'}>
                                <Tab key={0} className={tabStyle}>
                                    <p>Profile</p>
                                </Tab>
                                <Tab key={1} className={tabStyle}>
                                    <p>Stream Card</p>
                                </Tab>
                                <Tab key={2}  className={tabStyle}>
                                    <p>Links</p>
                                </Tab>
                                <Tab key={3}  className={tabStyle}>
                                    <p>Schedule</p>
                                </Tab>
                                <Tab key={4}  className={tabStyle}>
                                    <p>Merch</p>
                                </Tab>
                                <Tab key={5}  className={tabStyle}>
                                    <p>Credits</p>
                                </Tab>
                                <Tab key={6} disabled  className={tabStyle}>
                                    <p>Journal</p>
                                </Tab>
                                <Tab key={7} disabled  className={tabStyle}>
                                    <p>News</p>
                                </Tab>
                            </TabList>
                        </StandardLeftCol>
                        <StandardMainCont>
                            <TabPanels>
                                <TabPanel
                                    key={0}
                                >
                                    <ProfileForm />
                                </TabPanel>
                                <TabPanel key={1}>
                                    <h3 className={'font-semibold text-xl'}>Stream Card</h3>
                                    <StreamCardForm />
                                </TabPanel>
                                <TabPanel
                                    key={2}
                                >
                                    <LinksForm />
                                </TabPanel>
                                <TabPanel
                                    key={3}
                                >
                                    <ScheduleForm />
                                </TabPanel>
                                <TabPanel
                                    key={4}
                                >
                                    <MerchForm />
                                </TabPanel>
                                <TabPanel
                                    key={5}
                                >
                                    <CreditsForm />
                                </TabPanel>
                            </TabPanels>
                        </StandardMainCont>
                    </StandardWrapper>
                </TabGroup>
            }

            <Footer />
        </>
    )
}

export default Page;