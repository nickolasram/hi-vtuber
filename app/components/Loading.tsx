import flower from '@/public/images/hiFlower.png'
import {Nunito} from "next/font/google";
const nunito = Nunito(
    {
        subsets: ['latin'],
        weight: ['200', '300', '400', '500', '600', '700', '800', '900']
    }
);
export default function Loading() {
    return (
        <div className="w-full min-h-[80dvh] flex items-center justify-center">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`size-50 ${nunito.className}`}
                viewBox="0 0 120 120"
                fontSize={25}
                fill="black"
                stroke={"white"}
                strokeWidth={1.5}
                paintOrder={'stroke'}
            >
                <image href={flower.src} width={100} height={100} x={10} y={0}>
                    <animateTransform
                        attributeName="transform"
                        attributeType="XML"
                        type="rotate"
                        from="0 60 60"
                        to="360 60 60"
                        dur="5s"
                        repeatCount="indefinite" />
                </image>
                {/*<text*/}
                {/*    x={2.5}*/}
                {/*    y={60}*/}
                {/*    className={'ease-in-out'}*/}
                {/*>*/}
                {/*    L*/}
                {/*    <animateTransform*/}
                {/*        type={'translate'}*/}
                {/*        attributeName={'transform'}*/}
                {/*        values={'0,0;0,-10;0,0'}*/}
                {/*        dur={'3s'}*/}
                {/*        repeatCount={'indefinite'}*/}
                {/*    />*/}
                {/*</text>*/}
                {/*<text*/}
                {/*    x={16.5}*/}
                {/*    y={60}*/}
                {/*    className={'ease-in-out'}*/}
                {/*>*/}
                {/*    O*/}
                {/*    <animateTransform*/}
                {/*        type={'translate'}*/}
                {/*        attributeName={'transform'}*/}
                {/*        values={'0,0;0,-10;0,0'}*/}
                {/*        dur={'3s'}*/}
                {/*        begin={'0.25s'}*/}
                {/*        repeatCount={'indefinite'}*/}
                {/*    />*/}
                {/*</text>*/}
                {/*<text*/}
                {/*    x={36.5}*/}
                {/*    y={60}*/}
                {/*    className={'ease-in-out'}*/}
                {/*>*/}
                {/*    A*/}
                {/*    <animateTransform*/}
                {/*        type={'translate'}*/}
                {/*        attributeName={'transform'}*/}
                {/*        values={'0,0;0,-10;0,0'}*/}
                {/*        dur={'3s'}*/}
                {/*        begin={'.5s'}*/}
                {/*        repeatCount={'indefinite'}*/}
                {/*    />*/}
                {/*</text>*/}
                {/*<text*/}
                {/*    x={55.5}*/}
                {/*    y={60}*/}
                {/*    className={'ease-in-out'}*/}
                {/*>*/}
                {/*    D*/}
                {/*    <animateTransform*/}
                {/*        type={'translate'}*/}
                {/*        attributeName={'transform'}*/}
                {/*        values={'0,0;0,-10;0,0'}*/}
                {/*        dur={'3s'}*/}
                {/*        begin={'0.75s'}*/}
                {/*        repeatCount={'indefinite'}*/}
                {/*    />*/}
                {/*</text>*/}
                {/*<text*/}
                {/*    x={74.5}*/}
                {/*    y={60}*/}
                {/*    className={'ease-in-out'}*/}
                {/*>*/}
                {/*    I*/}
                {/*    <animateTransform*/}
                {/*        type={'translate'}*/}
                {/*        attributeName={'transform'}*/}
                {/*        values={'0,0;0,-10;0,0'}*/}
                {/*        dur={'3s'}*/}
                {/*        begin={'1s'}*/}
                {/*        repeatCount={'indefinite'}*/}
                {/*    />*/}
                {/*</text>*/}
                {/*<text*/}
                {/*    x={82}*/}
                {/*    y={60}*/}
                {/*    className={'ease-in-out'}*/}
                {/*>*/}
                {/*    N*/}
                {/*    <animateTransform*/}
                {/*        type={'translate'}*/}
                {/*        attributeName={'transform'}*/}
                {/*        values={'0,0;0,-10;0,0'}*/}
                {/*        dur={'3s'}*/}
                {/*        begin={'1.25s'}*/}
                {/*        repeatCount={'indefinite'}*/}
                {/*    />*/}
                {/*</text>*/}
                {/*<text*/}
                {/*    x={101}*/}
                {/*    y={60}*/}
                {/*    className={'ease-in-out'}*/}
                {/*>*/}
                {/*    G*/}
                {/*    <animateTransform*/}
                {/*        type={'translate'}*/}
                {/*        attributeName={'transform'}*/}
                {/*        values={'0,0;0,-10;0,0'}*/}
                {/*        dur={'3s'}*/}
                {/*        begin={'1.5s'}*/}
                {/*        repeatCount={'indefinite'}*/}
                {/*    />*/}
                {/*</text>*/}
            </svg>
        </div>
    )
}
///読み込み中