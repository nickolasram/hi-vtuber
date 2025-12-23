import bannerImage from "@/public/images/katakana layout united crop.png";
import quote from "@/public/images/quote layout.png";
import {Nunito} from "next/font/google";

interface FullLogoProps {
    size:'header'|'navbar';
}

const nunito = Nunito(
    {
        subsets: ['latin'],
        weight: ['200', '300', '400', '500', '600', '700', '800', '900']
    }
);

const FullLogo=({size}:FullLogoProps)=>{
    let classNames;
    if(size==='header'){
        classNames = {
            svgClasses:`${nunito.className} lg:h-[336.5px] lg:w-[562px] w-[393.4px] h-[235.55px] relative lg:right-[25px] right-[5px] justify-self-center row-start-1 row-span-1 col-start-1 col-span-2 lg:col-span-1 lg:col-start-2`,
            katakanaClasses:'lg:h-[306.5px] -translate-x-6 lg:translate-x-0 h-[158.55px] lg:w-[512px] w-[358.4px]',
            speechBubbleClasses:`quoteImage translate-x-2 lg:h-[96px] origin-bottom-right h-[67.2px] w-[67.2px] lg:w-[96px]`,
            fontSize:42,
            textX:1024/4 + 50,
            textY:593/2 + 38,
            katakanaX: 50,
            katakanaY: 40,
            speechSize:96,
            speechY:0,
            speechX:0
        }
    } else {
        classNames = {
            svgClasses:`${nunito.className} w-[250px] h-[150px] pointer-events-none`,
            katakanaClasses:'h-[79.3px] w-[179.2px]',
            speechBubbleClasses:`quoteImage translate-x-4 origin-bottom-right h-[40px] w-[40px]`,
            fontSize:25,
            textX:125,
            textY:80,
            katakanaX: 35,
            katakanaY: 30,
            speechSize:48,
            speechY:5,
            speechX:5
        }
    }
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            className={classNames.svgClasses}
        >
            <image
                href={bannerImage.src}
                x={classNames.katakanaX}
                y={classNames.katakanaY}
                className={classNames.katakanaClasses + ' pointer-events-auto'}
            />
            <image
                href={quote.src}
                x={classNames.speechX}
                y={classNames.speechY}
                height={classNames.speechSize}
                width={classNames.speechSize}
                className={classNames.speechBubbleClasses + ' pointer-events-auto'}
            >
                <animateTransform
                    attributeName={'transform'}
                    begin={'0'}
                    dur={'5s'}
                    type={'scale'}
                    values={'0.85;0.85;1;0.85;1;0.85;'}
                    keyTimes={'0;0.92;0.94;0.96;0.98;1'}
                    repeatCount={'indefinite'}
                />
            </image>
            <text
                stroke={'white'}
                strokeWidth={3}
                x={classNames.textX}
                y={classNames.textY}
                fill={'black'}
                textAnchor={'middle'}
                paintOrder={'stroke'}
                fontSize={classNames.fontSize}
                className={' pointer-events-auto'}
            >
                HI! VTUBER EXPO
            </text>
        </svg>
    )
}

export default FullLogo;