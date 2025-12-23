"use client"

import cookyTransparent from '@/public/images/cookyTransparent.png'
import otherStreamerTransparent from '@/public/images/otherStreamerTransparent.png'
import cookyNamePlate from '@/public/images/cookyName.jpg'
import otherNamePlate from '@/public/images/otherName.png'

interface StreamerFBDisplayProps {
    animation:"none" | "teleport-animation";
    fbImage: 'Cooky Usagida' | 'otherStreamer';
    streamerColors: string[];
    name: string;
    nameplate: "Cooky Usagida" | "OtherStreamer" | null;
}

const StreamerFBDisplay=({animation, fbImage, streamerColors, name, nameplate}:StreamerFBDisplayProps)=>{
    const fbImageSrc = fbImage == "Cooky Usagida" ? cookyTransparent.src : otherStreamerTransparent.src
    return(
        <div className={'flex-col flex w-60'}>
            <div className={'w-full aspect-[5/1]'}>
                { nameplate &&
                    <img src={nameplate=='Cooky Usagida'?cookyNamePlate.src:otherNamePlate.src} alt={name} className={'w-full'} />
                }
                { !nameplate &&
                    <p className={'text-center text-xl text-black'}>{name}</p>
                }
            </div>
            <div className={'grid grid-cols-1 grid-rows-1 w-60 h-115'}>
             <div className={'flex flex-col items-center justify-end w-60 h-105 row-span-1 row-start-1 col-start-1 col-span-1 place-self-end mb-10 z-99 overflow-y-hidden'}
                 style={{
                     animationName: animation,
                     animationDuration: '1500ms',
                     animationIterationCount: 1,
                     animationFillMode: 'forwards',
                 }}
             >
                 <img src={fbImageSrc} alt="streamer transparent" className={'w-60 h-105 object-contain  '}/>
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
        </div>
    )
}

export default StreamerFBDisplay;

