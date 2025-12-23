"use client"

import StandardWrapper from "@/app/components/standardizedLayoutComponents/StandardWrapper";
import Navbar from "@/app/components/Navbar";
import StandardLeftCol from "@/app/components/standardizedLayoutComponents/StandardLeftCol";
import StandardMainCont from "@/app/components/standardizedLayoutComponents/StandardMainCont";
import {useState} from "react";
import {INewsArticle} from "@/types";
import data from '@/data.json'
import NewsArticle from "@/app/components/NewsArticle";
import SmallNewsPreview from "@/app/components/SmallNewsPreview";
import Footer from "@/app/components/Footer";

const news = data.news2;

const Page=()=>{
    const [displayedArticle,setDisplayedArticle]=useState<INewsArticle>(news[0])
    return(
        <>
            <Navbar />
            <StandardWrapper>
                <StandardLeftCol>
                    { news.map((article:INewsArticle, index) => (
                        <SmallNewsPreview article={article} key={index} setArticle={setDisplayedArticle} />
                    ))
                    }
                    <div className={'lg:w-full max-lg:mr-2 max-lg:min-w-30 h-full lg:min-h-14 flex items-center justify-center'}>
                        <p className={'underline'}>
                            News Archive
                        </p>
                    </div>
                </StandardLeftCol>
                <StandardMainCont>
                    <NewsArticle article={displayedArticle} />
                </StandardMainCont>
            </StandardWrapper>
            <Footer />
        </>
    )
}

export default Page;