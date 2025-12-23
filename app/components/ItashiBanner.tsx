import itashiLogo from "@/public/images/itashiLogo.png";
import itashiProduct from "@/public/images/itashiProductOriginal.png";

const ItashiBanner = () => (
    <div className={'w-full bg-white h-[200px] overflow-hidden mt-15 flex border-y-[20px] border-black justify-between'}>
        <div className={'flex'}>
            <div className={'h-full w-1 bg-black'}>

            </div>
            <svg
                xmlns="http://www.w3.org/2000/svg"
                height={'160px'}
                width={'42px'}
                fill={'black'}
                viewBox={'0 0 4.2 16'}
            >
                <path
                    d={'M0 0H4.2L0 16z'}
                />
            </svg>
            <img className={'h-full'} src={itashiLogo.src} alt={'Itashi Coffee Co. Logo'} />
            <svg
                xmlns="http://www.w3.org/2000/svg"
                height={'163px'}
                width={'132px'}
                className={'0 0 132 163'}
                fill={'black'}
            >
                <path
                    d={'M0 163L42 0H132L90 163Z'}
                />
            </svg>
        </div>
        <div className={'h-full flex flex-col justify-between gap-1 py-2 items-center text-black font-bold'}>
            <p>&#34;Award-Winning Coffe for the Community We Love&#34;</p>
            <div className={'flex flex-col justify-center bg-black text-white p-2'}>
                <p className={'font-extrabold text-xl'}>Use Code <span className={'text-4xl'}>CookyUsagida</span></p>
                <p className={'font-extrabold text-xl'}>for <span className={'text-4xl'}>5% Off</span> Your Order!</p>
            </div>
            <div className={'flex items-center justify-center gap-5'}>
                <div className={'flex items-center justify-center'}>
                    <svg fill="#000000" width="24px" height="24px" viewBox="0 0 32 32" id="Camada_1" xmlns="http://www.w3.org/2000/svg">
                        <g>
                            <path d="M22.3,8.4c-0.8,0-1.4,0.6-1.4,1.4c0,0.8,0.6,1.4,1.4,1.4c0.8,0,1.4-0.6,1.4-1.4C23.7,9,23.1,8.4,22.3,8.4z"/>
                            <path d="M16,10.2c-3.3,0-5.9,2.7-5.9,5.9s2.7,5.9,5.9,5.9s5.9-2.7,5.9-5.9S19.3,10.2,16,10.2z M16,19.9c-2.1,0-3.8-1.7-3.8-3.8   c0-2.1,1.7-3.8,3.8-3.8c2.1,0,3.8,1.7,3.8,3.8C19.8,18.2,18.1,19.9,16,19.9z"/>
                            <path d="M20.8,4h-9.5C7.2,4,4,7.2,4,11.2v9.5c0,4,3.2,7.2,7.2,7.2h9.5c4,0,7.2-3.2,7.2-7.2v-9.5C28,7.2,24.8,4,20.8,4z M25.7,20.8   c0,2.7-2.2,5-5,5h-9.5c-2.7,0-5-2.2-5-5v-9.5c0-2.7,2.2-5,5-5h9.5c2.7,0,5,2.2,5,5V20.8z"/>
                        </g>
                    </svg>
                    <p>ItashaCoffee</p>
                </div>
                <p>itashacoffee.com</p>
            </div>
        </div>
        <div
            className={'h-[120%] -translate-y-5'}
        >
            <img src={itashiProduct.src} className={'h-full'} alt={"Itashi prodcut Image"} />
        </div>
        <svg
            xmlns="http://www.w3.org/2000/svg"
            height={'163px'}
            width={'46px'}
            fill={'black'}
            viewBox={'0 0 46 163'}
        >
            <path
                d={'M42 0h4V163H0Z'}
            />
        </svg>
    </div>
)

export default ItashiBanner;