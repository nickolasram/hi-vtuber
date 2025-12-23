import FullLogo from "@/app/components/FullLogo";
import Link from "next/link";

const SVGLink =({text}:{text:string})=>(
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="144"
        height="24"
        stroke={'white'}
        fill="black"
        strokeWidth={2.5}
        viewBox="0 0 48 24"
        fontSize={20}
        paintOrder={'stroke'}
        className='uppercase'
    >
        <text
            x={24}
            y={20}
            textAnchor={'middle'}
        >
            {text}
        </text>
    </svg>
)

const Navbar=()=>(
    <div className="w-full h-24 xxxx  sticky top-0 z-101">
        <div className={'w-full h-22 bg-white flex gap-5 bg-[url(assets/img/map2.png)] bg-cover'}>
            <Link href="/" className={'hover:brightness-110'}>
                <FullLogo size={'navbar'} />
            </Link>
            <div className={'lg:flex items-end gap-5 pb-2 hidden'}>
                <Link href="/members" className={'hover:brightness-150'}>
                    <SVGLink text={'members'} />
                </Link>
                <Link href="/schedule" className={'hover:brightness-150'}>
                    <SVGLink text={'schedule'} />
                </Link>
                <Link href="/news" className={'hover:brightness-150'}>
                    <SVGLink text={'news'} />
                </Link>
                <Link href="/merch" className={'hover:brightness-150'}>
                    <SVGLink text={'merch'} />
                </Link>

            </div>
        </div>
    </div>
)

export default Navbar;