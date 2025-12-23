"use client"

import cookyTransparent from '@/public/images/cookyTransparent.png'
import otherStreamerTransparent from '@/public/images/otherStreamerTransparent.png'
import {useState} from "react";
import Navbar from "@/app/components/Navbar";
import cookyPfp from '@/public/images/cooky_pfp.png';
import otherPfp from '@/public/images/other_pfp.png';
import thirdPfp from '@/public/images/third_pfp.png';
import data from '@/data.json'
import {useStreamerProfileContext} from "@/app/hooks/contexts";
import cookyNamePlate from '@/public/images/cookyName.jpg'
import otherNamePlate from '@/public/images/otherName.png'
import {IStreamer} from "@/types";
import SocialLinksBlock from "@/app/components/SocialLinksBlock";
import MerchPreview from "@/app/components/MerchPreview";
import Footer from "@/app/components/Footer";

const merch = data.merch;
const profiles = data.streamerProfiles;

const Scratch = () => {
    const {streamer, setStreamer} = useStreamerProfileContext();
    const [animation, setAnimation] = useState("none");
    const [imageSrc, setImageSrc] = useState(otherStreamerTransparent.src);
    const [streamerColors, setStreamerColors] = useState(['#000', '#FFF']);

    const changePic=(name:string,color1:string,color2:string)=>{
        let src:string;
        if (name == 'Cooky Usagida'){
            src = cookyTransparent.src
        } else {
            src = otherStreamerTransparent.src
        }
        setAnimation("teleport-animation");
        setTimeout(()=>{
            setImageSrc(src)
            setStreamerColors([color1,color2])
        }, 750)
        setTimeout(()=>{
            setAnimation("none");
        }, 1500)
    }

    const nameplate=(nameLogo:string)=>{
        if(nameLogo=='cookyName'){
            return cookyNamePlate.src
        } else {
            return otherNamePlate.src
        }
    }

    const PfpSelection=({streamerItem,index}:{streamerItem:IStreamer,index:number})=>{
        let src:string;
        if(streamerItem.name=='Cooky Usagida'){
            src = cookyPfp.src;
        }
        // else if(index%2==0){
        //     src = otherPfp.src
        // }
        else {
            src = thirdPfp.src
        }
        return (
            <img
                src={src} className={`transition-all cursor-pointer aspect-square w-20 min-w-20 max-w-20 ${streamerItem==streamer?'brightness-100':'brightness-75 hover:brightness-100'}`}
                onClick={()=>{
                    setStreamer(streamerItem);
                    changePic(streamerItem.name,streamerItem.color1,streamerItem.color2);
                }}
            />
        )
    }

    const getMerch=()=>{
        const featuredMerch = merch[0].merch;
        const newMerch = merch[1].merch;
        const filteredFMerch = featuredMerch.filter(obj=>obj.streamer==streamer?.name)
        const filteredNMerch = newMerch.filter(obj=>obj.streamer==streamer?.name)
        return [...filteredNMerch,...filteredFMerch];
    }

    return(
        <>
        <div className={'bg-white bg-[url(assets/img/hibg2.png)] bg-contain min-h-screen'}>
            <Navbar />
            { !streamer &&
                <div className="mt-12 mx-auto max-w-9/10 w-min gap-5 grid grid-cols-[repeat(6,1fr)]">
                    { profiles.map((streamer,index)=>(
                        <PfpSelection streamerItem={streamer} index={index} key={index} />
                    ))
                    }
                </div>
            }
            { streamer &&
                <div className={'flex lg:flex-row flex-col items-center lg:items-start lg:mx-auto lg:max-w-9/10 text-black  pb-24 lg:my-12 gap-5 lg:gap-15'}>
                    {/*Streamer Selection*/}
                    <div className={'lg:border-4 lg:overflow-x-hidden  order-0 border-0 border-b-4 border-[#94b9ff] lg:rounded-lg max-w-screen overflow-x-auto'}>
                        <div className={'[scrollbar-width:thin]  flex flex-row lg:flex-col overflow-y-auto min-w-fit lg:overflow-x-hidden max-h-[70%]'}>
                            { profiles.map((streamerItem,index)=>(
                                    <img
                                        key={index}
                                        src={streamerItem.name=='Cooky Usagida'?cookyPfp.src:otherPfp.src}
                                        className={`transition-all cursor-pointer aspect-square w-20 min-w-20 max-w-20 ${streamerItem==streamer?'brightness-100':'brightness-75 hover:brightness-100'}`}
                                        onClick={()=>{
                                            setStreamer(streamerItem);
                                            changePic(streamerItem.name,streamerItem.color1,streamerItem.color2);
                                        }}
                                    />
                                )
                            )
                            }
                        </div>
                    </div>
                    <div className={'mx-5 lg:mx-0 lg:w-1/2 mt-1 order-3 lg:order-0'}>
                        <p className={'w-full'}>
                            {streamer.description}
                        </p>
                        <div className={'grid lg:grid-cols-[repeat(3,1fr)] grid-cols-[repeat(2,1fr)] gap-4 mt-4'}>
                            { getMerch().map((merch,index)=>(
                                    <MerchPreview merch={merch} key={index}/>
                            ))
                            }
                        </div>
                    </div>
                    {/*Streamer Visuals Column*/}
                    <div className={'flex flex-col items-center w-60 order-1 lg:order-0'}>
                        {/*Streamer Nameplate*/}
                        <div className={'w-full aspect-[5/1]'}>
                            { streamer.nameLogo &&
                                <img src={nameplate(streamer.nameLogo)} alt={streamer.name} className={'w-full'} />
                            }
                            { !streamer.nameLogo &&
                                <p className={'text-center text-xl text-black'}>{streamer.name}</p>
                            }
                        </div>
                        {/*Streamer full body and svg*/}
                        <div className={'grid grid-cols-1 grid-rows-1 w-60 h-115'}>
                            <div className={'flex flex-col items-center justify-end w-60 h-105 row-span-1 row-start-1 col-start-1 col-span-1 place-self-end mb-10 z-99 overflow-y-hidden'}
                                 style={{
                                     animationName: animation,
                                     animationDuration: '1500ms',
                                     animationIterationCount: 1,
                                     animationFillMode: 'forwards',
                                 }}
                            >
                                <img src={imageSrc} alt="streamer transparent" className={'w-60 h-105 object-contain  '}/>
                            </div>
                            <div className={'w-60 h-20 flex justify-center items-center col-start-1 col-span-1 place-self-end row-span-1 row-start-1'}>
                                <svg
                                    className={'size-60 rotate-x-70'}
                                    viewBox="0 0 240 240"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <rect
                                        x={54}
                                        y={54}
                                        width={36}
                                        height={36}
                                        fill={streamerColors[0]}
                                        transform={'rotate(45)'}
                                        className={'origin-center'}
                                    >
                                        <animate
                                            attributeName="fill"
                                            begin="0s"
                                            dur="5s"
                                            values={`${streamerColors[0]};${streamerColors[1]};${streamerColors[0]}`}
                                            repeatCount="indefinite" />
                                    </rect>
                                    <rect
                                        x={102}
                                        y={54}
                                        width={36}
                                        height={36}
                                        fill={streamerColors[0]}
                                        transform={'rotate(45)'}
                                        className={'origin-center'}
                                    >
                                        <animate
                                            attributeName="fill"
                                            begin="500ms"
                                            dur="5s"
                                            values={`${streamerColors[0]};${streamerColors[1]};${streamerColors[0]}`}
                                            repeatCount="indefinite" />
                                    </rect>
                                    <rect
                                        x={150}
                                        y={54}
                                        width={36}
                                        height={36}
                                        fill={streamerColors[0]}
                                        transform={'rotate(45)'}
                                        className={'origin-center'}
                                    >
                                        <animate
                                            attributeName="fill"
                                            begin="1s"
                                            dur="5s"
                                            values={`${streamerColors[0]};${streamerColors[1]};${streamerColors[0]}`}
                                            repeatCount="indefinite" />
                                    </rect>
                                    <rect
                                        x={54}
                                        y={102}
                                        width={36}
                                        height={36}
                                        fill={streamerColors[0]}
                                        transform={'rotate(45)'}
                                        className={'origin-center'}
                                    >
                                        <animate
                                            attributeName="fill"
                                            begin="3500ms"
                                            dur="5s"
                                            values={`${streamerColors[0]};${streamerColors[1]};${streamerColors[0]}`}
                                            repeatCount="indefinite" />
                                    </rect>
                                    <rect
                                        x={102}
                                        y={102}
                                        width={36}
                                        height={36}
                                        fill={streamerColors[0]}
                                        transform={'rotate(45)'}
                                        className={'origin-center'}
                                    >
                                        <animate
                                            attributeName="fill"
                                            begin="2s"
                                            dur="5s"
                                            values={`${streamerColors[0]};${streamerColors[1]};${streamerColors[0]}`}
                                            repeatCount="indefinite" />
                                    </rect>
                                    <rect
                                        x={150}
                                        y={102}
                                        width={36}
                                        height={36}
                                        fill={streamerColors[0]}
                                        transform={'rotate(45)'}
                                        className={'origin-center'}
                                    >
                                        <animate
                                            attributeName="fill"
                                            begin="1500ms"
                                            dur="5s"
                                            values={`${streamerColors[0]};${streamerColors[1]};${streamerColors[0]}`}
                                            repeatCount="indefinite" />
                                    </rect>
                                    <rect
                                        x={54}
                                        y={150}
                                        width={36}
                                        height={36}
                                        fill={streamerColors[0]}
                                        transform={'rotate(45)'}
                                        className={'origin-center'}
                                    >
                                        <animate
                                            attributeName="fill"
                                            begin="3s"
                                            dur="5s"
                                            values={`${streamerColors[0]};${streamerColors[1]};${streamerColors[0]}`}
                                            repeatCount="indefinite" />
                                    </rect>
                                    <rect
                                        x={102}
                                        y={150}
                                        width={36}
                                        height={36}
                                        fill={streamerColors[0]}
                                        transform={'rotate(45)'}
                                        className={'origin-center'}
                                    >
                                        <animate
                                            attributeName="fill"
                                            begin="2500ms"
                                            dur="5s"
                                            values={`${streamerColors[0]};${streamerColors[1]};${streamerColors[0]}`}
                                            repeatCount="indefinite" />
                                    </rect>
                                    <rect
                                        x={150}
                                        y={150}
                                        width={36}
                                        height={36}
                                        fill={streamerColors[0]}
                                        transform={'rotate(45)'}
                                        className={'origin-center'}
                                    >
                                        <animate
                                            attributeName="fill"
                                            begin="2s"
                                            dur="5s"
                                            values={`${streamerColors[0]};${streamerColors[1]};${streamerColors[0]}`}
                                            repeatCount="indefinite" />
                                    </rect>
                                    <defs>
                                        <linearGradient id={'gradient'} x1={0} x2={0} y1={0} y2={1}>
                                            <stop offset={'25%'} stopColor={streamerColors[0]} />
                                            <stop offset={'75%'} stopColor={streamerColors[1]} />
                                        </linearGradient>
                                        <mask
                                            id="myMask">
                                            <circle
                                                cx="32"
                                                cy="32"
                                                strokeWidth={1}
                                                r="30"
                                                stroke={'black'}
                                                fill={'white'}
                                            />
                                        </mask>
                                        <clipPath id="clipPath">
                                            <path
                                                clipRule={'evenodd'}
                                                fill={'white'}
                                                stroke={'black'}
                                                d="M 120 120 m 115, 0 a 115,115 0 1,0 -230,0 a 115,115 0 1,0  230,0M 120 120 m 100, 0 a 100,100 0 1,0 -200,0 a 100,100 0 1,0  200,0"
                                            />
                                        </clipPath>
                                    </defs>
                                    <rect
                                        clipPath={'url(#clipPath)'}
                                        x={2}
                                        y={2}
                                        width={240}
                                        height={240}
                                        fill="url(#gradient)"
                                    >
                                        <animateTransform
                                            attributeName="transform"
                                            begin="0s"
                                            dur="5s"
                                            type="rotate"
                                            from="0 120 120"
                                            to="360 120 120"
                                            repeatCount="indefinite" />
                                    </rect>
                                </svg>
                            </div>
                        </div>
                        { streamer.oshiMark &&
                            <p className={'text-center text-4xl mt-3'}>{streamer.oshiMark}</p>
                        }
                    {/*Credits*/}
                        <div className={'w-full mt-4 border-1 border-gray-500'}>
                            <p className={'text-center font-bold'}>Credits</p>
                            { streamer.credits.map((credit,i)=>(
                                <div className={'border-t-1 border-gray-300 w-full'} key={i}>
                                    <p className={'text-center text-sm font-bold text-gray-800 mt-1'}>{credit.title}</p>
                                    <p className={'text-center'}>{credit.credit}</p>
                                </div>
                            ))
                            }
                        </div>
                    </div>
                    {/*Socials*/}
                    <div className={'lg:sticky order-2 lg:order-0'}>
                        <SocialLinksBlock flip={true} />
                    </div>
                </div>
            }
        </div>
        <Footer />
        </>
    )
}
export default Scratch;
