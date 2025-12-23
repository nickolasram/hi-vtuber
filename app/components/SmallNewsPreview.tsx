import {INewsArticle} from "@/types";
import defaultHeaderImage from '@/public/images/katakana layout united crop.png'
import promHeaderImage from '@/public/images/prompreview.png'

interface SmallNewsPreviewProps {
    article:INewsArticle;
    setArticle: (article:INewsArticle) => void;
}

const SmallNewsPreview = ({article, setArticle}:SmallNewsPreviewProps) => {
    let headerImageSrc:string;
    if(article.headerImage=="default"){
        headerImageSrc = defaultHeaderImage.src;
    } else {
        headerImageSrc = promHeaderImage.src;
    }
    return (
        <div className="lg:w-full cursor-pointer max-lg:border-r-8 max-lg:min-w-50 h-full lg:h-28 lg:border-b-8 border-[#cdffd9]"
            onClick={()=>setArticle(article)}
        >
            <div className="w-full h-1/2 overflow-hidden flex items-center justify-center">
                <img src={headerImageSrc} alt={'header image preview'} className={'max-w-[110%]'} />
            </div>
            <h2 className={'text-md text-center font-bold line-clamp-2'}>
                {article.headline}
            </h2>
        </div>
        )
}

export default SmallNewsPreview;