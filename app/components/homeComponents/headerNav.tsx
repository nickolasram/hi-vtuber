import FullLogo from "@/app/components/FullLogo";
import SocialLinksBlock from "@/app/components/SocialLinksBlock";
import Link from 'next/link'

const GreenHeaderLink=({text, href}:{text: string, href: string})=>{
    return (
        <Link
            href={href}
            className={'bg-[#cdffd9] text-shadow-xs text-shadow-gray-500 text-[#94b9ff] font-bold w-40 text-center text-xl py-2 rounded-full ring-2 ring-neutral-500'}>
            {text}
        </Link>
    )
}

const BlueHeaderLink=({text}:{text: string})=>{
    return (<p className={'bg-[#94b9ff] text-[#cdffd9] text-shadow-xs text-shadow-gray-500 font-bold w-40 text-center text-xl py-2 rounded-full ring-2 ring-neutral-500'}>{text}</p>)
}

const HeaderNav=()=>{
    return(
        <div className={'pb-2 overflow-x-hidden grid grid-cols-2 lg:grid-cols-[repeat(3,1fr)] grid-rows-[(min-content_auto)] lg:grid-rows-1 bg-[url(assets/img/map2.png)] lg:bg-cover bg-size-[150%] bg-top bg-no-repeat'}>
            <div
                className={'flex gap-5 justify-self-center lg:justify-self-start flex-col justify-around items-start lg:ml-[40px] ml-[10px] row-start-2 row-span-1 lg:row-start-1 col-start-1 col-span-1'}
            >
                <GreenHeaderLink text={'ABOUT'} href={'#about'}/>
                <GreenHeaderLink text={'MEMBERS'} href={'#about'} />
                <GreenHeaderLink text={'NEWS'} href={'/news'} />
                <div className={'flex items-center justify-between gap-8'}>
                    <GreenHeaderLink text={'SCHEDULE'} href={'#about'} />
                    <p className={'text-black text-2xl hidden lg:inline'}>#HIVTuberExpo</p>
                </div>
            </div>
            <FullLogo size={'header'} />
            <div
                className={'flex gap-5 flex-col justify-around justify-self-center lg:justify-self-end items-end lg:mr-[40px] mr-[10px] row-start-2 row-span-1 lg:row-start-1 lg:col-start-3 col-span-1 col-start-2'}
            >
                <BlueHeaderLink text={'MERCH'} />
                <BlueHeaderLink text={'SUPPORT'} />
                <BlueHeaderLink text={'CONTACT'} />
                <p className={'text-black text-xl lg:hidden w-40 text-center'}>#HIVTuberExpo</p>
                <div className={'lg:block hidden'}>
                    <SocialLinksBlock flip={false} />
                </div>
            </div>
            <div className={'block mt-5 lg:hidden col-start-1  col-span-2 justify-self-center row-start-3 row-span-1'}>
                <SocialLinksBlock flip={false}/>
            </div>

        </div>
    )
}
export default HeaderNav;
