import {INewsArticle} from "@/types";
import defaultHeaderImage from '@/public/images/katakana layout united crop.png'
import promHeaderImage from '@/public/images/prompreview.png'

interface NewsArticleProps {
    article:INewsArticle
}

const NewsArticle = ({article}:NewsArticleProps) => {
    let headerImageSrc:string;
    if(article.headerImage=="default"){
        headerImageSrc = defaultHeaderImage.src;
    } else {
        headerImageSrc = promHeaderImage.src;
    }

    return (
        <div className={'h-full w-full'}>
            <img
                className={'w-full max-h-100 object-contain'}
                src={headerImageSrc}
                alt={'header image'}
            />
            <h1 className={'text-center text-4xl font-bold mt-6'}>
                {article.headline}
            </h1>
            <div className={'w-full text-lg text-gray-600 font-bold'}>
                <p>{article.author}</p>
            </div>
            <article className={'lg:max-w-[1000px] mt-6 text-lg'}>
                {article.body}
            </article>
        </div>
    )
}

export default NewsArticle;