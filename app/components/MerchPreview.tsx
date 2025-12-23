import {IMerchPreview} from "@/types";
import cookyButtons from '@/public/images/cookyButtons.png'
import cookyShirt from '@/public/images/cookyShirt.png'
import cookyHappi from '@/public/images/cookyHappi.png'
import cookySticker from '@/public/images/cookySticker.png'
import streamerKeychain from '@/public/images/streamerKeychain.png'
import streamerPoster from '@/public/images/streamerPoster.png'
import streamerStand from '@/public/images/streamerStand.jpg'
import streamerSweater from '@/public/images/streamerSweater.png'
import thirdPin from '@/public/images/thirdPin.png'
import thirdPoster from '@/public/images/thirdPoster.png'
import thirdShirt from '@/public/images/thirdShirt.png'


interface MerchPreviewProps {
    merch: IMerchPreview;
}

const getMerchImage=(imageName:string)=>{
    switch(imageName){
        case 'cookyButtons':
            return cookyButtons.src;
        case 'cookyShirt':
            return cookyShirt.src;
        case 'cookySticker':
            return cookySticker.src;
        case 'cookyHappi':
            return cookyHappi.src;
        case 'streamerKeychain':
            return streamerKeychain.src;
        case 'streamerPoster':
            return streamerPoster.src;
        case 'streamerStand':
            return streamerStand.src;
        case 'streamerSweater':
            return streamerSweater.src;
        case 'thirdPin':
            return thirdPin.src;
        case 'thirdShirt':
            return thirdShirt.src;
        case 'thirdPoster':
            return thirdPoster.src;
        default:
            return thirdShirt.src;
    }
}

const MerchPreview=({merch}:MerchPreviewProps)=> {
    return(
        <div
            className={`shadow-gray-500 shadow-sm p-2 rounded-sm h-65 w-full max-w-45 grid grid-rows-[70%_48px_1fr] grid-cols-1`}>
            <div className={`h-full w-full bg-white`}>
                <img
                    alt={'image picture'}
                    src={getMerchImage(merch.picture)}
                    className={'object-contain aspect-square'}
                />
            </div>
            <div className={`h-full w-full bg-white`}>
                <p className={'line-clamp-2 bg-white px-1 h-12 min-h-12 grow-0'}>{merch.name}</p>
            </div>
            <div className={`h-full w-full bg-white flex items-end`}>
                <div className={'flex justify-start gap-2 bg-white w-full px-1'}>
                    <p className={''}>${merch.price}</p>
                    <p className={'text-gray-500'}>via {merch.store}</p>
                </div>
            </div>
        </div>
    )
}
export default MerchPreview;