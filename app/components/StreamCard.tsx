import iriamSmall from "@/public/images/IRIAMSmall.png"
import cooky_pfp from  "@/public/images/cooky_pfp.png"
import other_pfp from "@/public/images/other_pfp.png"

interface StreamCardProps{
    backgroundHex:string;
    borderHex:string;
    pfpBorderHex:string;
    textColorHex:string;
    nameBgHex:string;
    nameColorHex:string;
    timeString:string;
    nameString:string;
    titleString?:string;
    twitchBoolean:boolean;
    youtubeBoolean:boolean;
    iriamBoolean:boolean;
    pfpString:"Cooky Usagida"|"OtherStreamer";
}

const StreamCard=(
    {
        backgroundHex,
        borderHex,
        textColorHex,
        nameBgHex,
        pfpBorderHex,
        nameColorHex,
        timeString,
        nameString,
        titleString,
        twitchBoolean,
        youtubeBoolean,
        iriamBoolean,
        pfpString
    }:StreamCardProps
)=>{
    let pfpSrc;
    if (pfpString=="Cooky Usagida"){
        pfpSrc=cooky_pfp.src;
    } else{
        pfpSrc=other_pfp.src;
    }

    return (
        <div className={'w-full flex flex-col items-end'}>
            <div
                className="rounded-l-full w-full h-14 scheduleEntry text-right border-3 border-l-0 font-extrabold"
                style={{
                    backgroundColor: backgroundHex,
                    color: textColorHex,
                    borderColor: borderHex,
                }}
            >
                {/*PFP*/}
                <div className={`h-full aspect-square z-3
                                      row-start-1 row-end-3 col-span-full`}>
                    <div
                        className={'rounded-full bg-white border-3 h-full w-full'}
                        style={{
                            borderColor: pfpBorderHex,
                        }}
                    >
                        <img src={pfpSrc} alt={"pfp"} className={'h-full w-full rounded-full'} />
                    </div>
                </div>
                {/*name*/}
                <div className={`h-full col-start-2 col-end-15 md:col-end-15 row-start-2 row-end-3 rounded-l-full w-full  pl-[30%]`}
                     style={{
                         backgroundColor: nameBgHex,
                         color: nameColorHex
                     }}
                >
                    <div className={`h-full z-2 bg-inherit w-full flex items-center justify-end`}
                         style={{
                             containerType:'inline-size'
                         }}
                    >
                        <p className={`text-nowrap pr-1 text-[clamp(0.3rem,11cqw,1rem)]`}>
                            {nameString}
                        </p>
                    </div>
                </div>
                {/*title*/}
                { titleString &&
                    <div className={'row-start-1 row-end-2 col-start-5 ml-[10%] col-end-23 flex items-center justify-end'}>
                        <div className={`w-1/2 flex items-center justify-end`}
                             style={{
                                 containerType:'inline-size'
                             }}
                        >
                            <p className={`text-[clamp(0.3rem,18cqw,1rem)] text-nowrap pr-2`}>{titleString}</p>
                        </div>
                    </div>
                }
                {/*time*/}
                <div
                    className={`flex justify-end items-center h-full self-end row-start-2 row-end-3 md:col-start-15 col-start-15 col-end-23`}
                    style={{
                        containerType:'inline-size'
                    }}
                >
                    <p  className={'text-[clamp(0.3rem,24cqw,1rem)] pr-2'}>{timeString}</p>
                </div>
            </div>
            <div className={'w-min h-6 px-2 gap-2 flex items-center'}>
                { twitchBoolean &&
                    <div className={`size-5`}>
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
                { youtubeBoolean &&
                    <div  className={`size-5 `}>
                        <svg viewBox="5.368 7.414 53.9 43.9" xmlns="http://www.w3.org/2000/svg"><path fill="#FFF" d="M41.272 31.81c-4.942-2.641-9.674-5.069-14.511-7.604v15.165c5.09-2.767 10.455-5.301 14.532-7.561h-.021z"/><path fill="#E8E0E0" d="M41.272 31.81c-4.942-2.641-14.511-7.604-14.511-7.604l12.758 8.575c.001 0-2.324 1.289 1.753-.971z"/><path fill="#CD201F" d="M27.691 51.242c-10.265-.189-13.771-.359-15.926-.803-1.458-.295-2.725-.95-3.654-1.9-.718-.719-1.289-1.816-1.732-3.338-.38-1.268-.528-2.323-.739-4.9-.323-5.816-.4-10.571 0-15.884.33-2.934.49-6.417 2.682-8.449 1.035-.951 2.239-1.563 3.591-1.816 2.112-.401 11.11-.718 20.425-.718 9.294 0 18.312.317 20.426.718 1.689.317 3.273 1.267 4.203 2.492 2 3.146 2.035 7.058 2.238 10.118.084 1.458.084 9.737 0 11.195-.316 4.836-.57 6.547-1.288 8.321-.444 1.12-.823 1.711-1.479 2.366a7.085 7.085 0 0 1-3.76 1.922c-8.883.668-16.426.813-24.987.676zM41.294 31.81c-4.942-2.641-9.674-5.09-14.511-7.625v15.166c5.09-2.767 10.456-5.302 14.532-7.562l-.021.021z"/></svg>
                    </div>
                }
                { iriamBoolean &&
                    <div  className={`size-5 `}>
                        <img alt="iriam logo" src={iriamSmall.src} className={`w-full`}/>
                    </div>
                }
            </div>
        </div>
    )
}

export default StreamCard