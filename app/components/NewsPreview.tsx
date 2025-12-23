import {IArticle} from "@/types";
import prompreview from '@/public/images/prompreview.png'
import katakanaLogo from '@/public/images/katakana layout united crop.png'

interface NewsPreviewProps {
    article: IArticle;
}

const NewsPreview=({article}: NewsPreviewProps)=>{
    const imageRouter =(imageName: string)=>{
        if(imageName === 'default'){
            return katakanaLogo.src;
        }
        if(imageName === 'prompreview'){
            return prompreview.src;
        }
    }

    return (
        <>
        <div className={'lg:h-100 lg:w-54 w-full flex-col flex lg:not-first-of-type:flex group cursor-pointer my-1 not-first-of-type:hidden'}>
            {/*<div className={'grow-0 bg-white shadow-[0px_0px_4px_1px] shadow-gray-500'}>*/}
            <div className={'grow-0 bg-white shadow-[0px_0px_4px_1px] shadow-gray-500'}>
                <div
                    className={`grid grid-rows-1 grid-cols-1 w-full min-h-33 text-shadow-md text-shadow-white  items-center justify-center overflow-hidden`}
                >
                    <img src={imageRouter(article.image)} className={'z-50 row-start-1 row-span-1 col-start-1 col-span-1'} />
                </div>
                <p className={'text-black text-xl font-bold line-clamp-2 text-center mx-2 mt-2'}>
                    {article.headline}
                </p>
                <p className={'lg:line-clamp-6 line-clamp-3 text-center text-black mx-2 mb-2'}>{article.body}</p>
            </div>
            <div className={'grow-1 w-full lg:flex hidden flex-col px-4 pb-1 justify-end items-end'}>
                <div className={'flex items-center group-hover:scale-105'}>
                    <p className={'group-hover:underline text-black text-shadow-[1px_0_2px_#fff,0px_1px_2px_#fff,-1px_0_2px_#fff,0px_-1px_2px_#fff]'}>Read Article</p>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                         stroke="black" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5"/>
                    </svg>

                </div>
            </div>
        </div>
            <div className={'h-102 w-3 bg-white not-first-of-type:hidden lg:not-first-of-type:block'}></div>
        </>
    )
}

export default NewsPreview;