import {ChangeEvent, FormEvent, useReducer, useRef} from "react";
import toast from "react-hot-toast";
import {Button, Input} from "@headlessui/react";

const fullModelFormatting = `This image will be displayed on your profile page within a container that is 240px wide and 420px high (a ratio of 12:21).
                             If your image is fewer than 460px tall or 240px wide, it may appear blurry or pixelated. If the ratio
                             of your image's width-to-height is not generally a 1:1.9 ratio, it may be appear shrunk and
                              not fill the entire container.`

interface ModelFormProps {
    url: string;
    avatarHPlacement:number;
    avatarVPlacement:number;
    avatarZoom:number;
}

const ModelForm=({url, avatarHPlacement, avatarVPlacement, avatarZoom}:ModelFormProps)=>{
    const [state, dispatch] = useReducer(
        (state, newState) => ({...state, ...newState}),
        {
            vertSlider:avatarVPlacement,
            horizSlider:avatarHPlacement,
            zoomSlider:avatarZoom,
            format:false,
            adjuster:false,
            adjusterUrl:url
        }
    );
    const imageInputRef = useRef<HTMLInputElement>(null);
    const handleFileChange = (e:ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files ? e.target.files[0] : undefined
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => {
                dispatch({adjusterUrl: reader.result})
                dispatch({adjuster: true})
            }
            reader.readAsDataURL(file)
        } else {
            toast('No File Detected')
        }
    }
    const handleOnChange = (event:ChangeEvent<HTMLInputElement>) => {
        const {name, value } = event.target;
        dispatch({ [name]: value });
    };

    async function attemptUpdatePosition(){
        const response = await fetch('/api/updateUser', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                avatarHPlacement: state.horizSlider,
                avatarVPlacement: state.vertSlider,
                avatarZoom: state.zoomSlider,
            })
        })
    }

    async function attemptUpdateAvatar(e:FormEvent) {
        e.preventDefault()
        const formData = new FormData();
        formData.append('file', imageInputRef!.current!.files![0] )
        const response = await fetch('/api/uploadImage', {
            method: 'POST',
            body: formData,
        }).then(async res => {
            if (res.ok) {
                const secondResponse = await fetch('/api/updateUser', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({
                        avatarUrl: res.statusText,
                        avatarHPlacement: state.horizSlider,
                        avatarVPlacement: state.vertSlider,
                        avatarZoom: state.zoomSlider,
                    }),
                }).then( res2 =>{
                        if(res2.ok){
                            return res2.json()
                        }else {
                            console.log(res2)
                            throw new Error(`${res2.statusText}`)
                        }
                    }
                )
                return res.json()
            } else {
                console.log(res)
                throw new Error(`${res.statusText}`)
            }
        })
    }

    async function attemptUpdateUser(e:FormEvent){
        e.preventDefault()
        if (state.adjusterUrl == url
            && state.zoomSlider == avatarZoom
            && state.horizSlider == avatarHPlacement
            && state.vertSlider == avatarVPlacement
        ) {
            toast.error('no changes detected')
        } else {
            toast.promise(()=>{
                    if(state.adjusterUrl==url){
                        return attemptUpdatePosition()
                    } else {
                        return attemptUpdateAvatar(e)
                    }
                },
                {
                    loading: 'Attempting to Update Model...',
                    success: 'Successfully updated',
                    error: (err) => `${err}`,
                },
                {
                    style: {
                        minWidth: '250px'
                    },
                    success: {
                        duration: 1000,
                    }
                }
            )
        }
    }

    return (
        <form onSubmit={attemptUpdateUser}>
            <div className={'flex gap-10 mb-15 flex-col lg:flex-row'}>
                <div>
                    <p className={'text-lg font-semibold self-start w-full'}>Current Model</p>
                    <div className={'flex gap-2 mb-2'}>
                        <div className={'flex flex-col items-center'}>
                            <p className={'text-sm text-gray-600'}>Profile Page <span className={'text-gray-600 font-normal'}>(1/2 scale)</span></p>
                            <div className={'w-30 h-52.5 border rounded-lg overflow-hidden'}>
                                <img
                                    src={url}
                                    alt={'streamer model'}
                                    style={{
                                        width: `${avatarZoom}%`,
                                        minWidth: `${avatarZoom}%`,
                                        position: 'relative',
                                        bottom: `${avatarVPlacement}%`,
                                        left: `${avatarHPlacement}%`,
                                    }}/>
                            </div>
                        </div>
                        <div>
                            <p className={'text-sm text-gray-600 pl-13'}>Home Page (desktop)</p>
                            <div className={'w-[204px] h-[204px] flex justify-center items-center [clip-path:path("M51_1H204l-51_202H0Z")] bg-black'}>
                                <div
                                    className={'w-[200px] h-[200px] bg-white [clip-path:path("M50_0H200l-50_200H0Z")]'}
                                >
                                    <img
                                        src={url}
                                        alt={'banner image'}
                                        style={{
                                            width: `${avatarZoom}%`,
                                            minWidth: `${avatarZoom}%`,
                                            position: 'relative',
                                            bottom: `${avatarVPlacement}%`,
                                            left: `${avatarHPlacement}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                        {/*<div>*/}
                        {/*    <p className={'text-sm text-gray-600'}>Home Page (mobile)</p>*/}
                        {/*    <div className={'w-[104px] h-[104px] flex justify-center items-center [clip-path:path("M26_1H104l-26_102H0Z")] bg-black'}>*/}
                        {/*        <div*/}
                        {/*            className={'w-[100px] h-[100px] bg-white [clip-path:path("M25_0H100l-25_100H0Z")]'}*/}
                        {/*        >*/}
                        {/*            <img*/}
                        {/*                src={url}*/}
                        {/*                alt={'banner image'}*/}
                        {/*                style={{*/}
                        {/*                    width: `${avatarZoom}%`,*/}
                        {/*                    minWidth: `${avatarZoom}%`,*/}
                        {/*                    position: 'relative',*/}
                        {/*                    bottom: `${avatarVPlacement}%`,*/}
                        {/*                    left: `${avatarHPlacement}%`,*/}
                        {/*                }}*/}
                        {/*            />*/}
                        {/*        </div>*/}
                        {/*    </div>*/}
                        {/*</div>*/}
                    </div>
                    <Button
                        className={'border bg-gray-200 px-2 mb-5 cursor-pointer'}
                        onClick={()=>{
                            if(state.adjusterUrl != url){
                                dispatch({adjusterUrl: url})
                            }
                            dispatch({adjuster: true})
                        }}
                    >
                        Adjust Current PFP
                    </Button>

                    <div className={'flex gap-1'}>
                        <p className={'block font-semibold'}>Upload New Image</p>
                    </div>
                    <div className={'grid'}>
                        <div
                            className={'h-full w-[10ch] col-start-1 col-end-2 row-start-1 row-end-2 bg-gray-200 border-1 border-gray-600'}></div>
                        <Input ref={imageInputRef} type={'file'} onChange={handleFileChange} accept={'image/*'}  className={'cursor-pointer row-start-1 row-end-2 col-start-1 col-end-2 ml-0.5'}/>
                    </div>
                    <p
                        className={'underline text-gray-600 text-sm mb-5 cursor-pointer w-fit'}
                        onClick={()=>{
                            dispatch({format: !state.format})
                        }}
                    >
                        formatting guidelines
                    </p>
                </div>
                <div className={'flex flex-col items-start justify-between'}>
                    { state.adjuster ?
                        <div className={'flex gap-5 pt-12'}>
                            <div className={'w-min'}>
                                <div className={'flex gap-2 mb-2'}>
                                    <div className={'flex flex-col items-center'}>
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox={'0 0 25 25'}
                                            className={'size-3'}
                                            fill='gray'
                                        >
                                            <path
                                                d={'M13 0L25 16h-8V25h-9v-9H0Z'}
                                            />
                                        </svg>
                                        <input
                                            name={'vertSlider'}
                                            type='range'
                                            className={'[writing-mode:vertical-lr] [direction:rtl] h-48'}
                                            min={-100}
                                            max={100}
                                            step={1}
                                            value={state.vertSlider}
                                            onChange={handleOnChange}
                                        />
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox={'0 0 25 25'}
                                            className={'size-3'}
                                            fill='gray'
                                            transform={'rotate(180)'}
                                        >
                                            <path
                                                d={'M13 0L25 16h-8V25h-9v-9H0Z'}
                                            />
                                        </svg>
                                    </div>
                                    <div className={'w-[204px] h-[204px] flex justify-center items-center [clip-path:path("M51_1H204l-51_202H0Z")] bg-black'}>
                                        <div
                                            className={'w-[200px] h-[200px] bg-white [clip-path:path("M50_0H200l-50_200H0Z")]'}
                                        >
                                            <img
                                                src={state.adjusterUrl}
                                                alt={'banner image'}
                                                style={{
                                                    width: `${state.zoomSlider}%`,
                                                    minWidth: `${state.zoomSlider}%`,
                                                    position: 'relative',
                                                    bottom: `${state.vertSlider}%`,
                                                    left: `${state.horizSlider}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className={''}>
                                    <div className={'flex items-center justify-center'}>
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox={'0 0 25 25'}
                                            className={'size-3'}
                                            fill='gray'
                                            transform={'rotate(-90)'}
                                        >
                                            <path
                                                d={'M13 0L25 16h-8V25h-9v-9H0Z'}
                                            />
                                        </svg>
                                        <input
                                            name={'horizSlider'}
                                            type='range'
                                            className={'w-50'}
                                            min={-100}
                                            max={100}
                                            step={1}
                                            value={state.horizSlider}
                                            onChange={handleOnChange}
                                        />
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox={'0 0 25 25'}
                                            className={'size-3'}
                                            fill='gray'
                                            transform={'rotate(90)'}
                                        >
                                            <path
                                                d={'M13 0L25 16h-8V25h-9v-9H0Z'}
                                            />
                                        </svg>
                                    </div>
                                    <div className={'flex items-center justify-center'}>
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="6"
                                             stroke="gray" className="size-3">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14"/>
                                        </svg>
                                        <input
                                            name={'zoomSlider'}
                                            type='range'
                                            className={'w-50'}
                                            min={0}
                                            max={200}
                                            step={1}
                                            value={state.zoomSlider}
                                            onChange={handleOnChange}
                                        />
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="6"
                                             stroke="gray" className="size-3">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15"/>
                                        </svg>
                                    </div>
                                    <div className={'flex items-center justify-start gap-1'}>
                                        <p>Reset:</p>
                                        <Button
                                            onClick={() => {dispatch({vertSlider: 0})}}
                                            className={'cursor-pointer border p-1 flex items-center rounded-sm bg-gray-100 justify-center'}>
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox={'0 0 25 25'}
                                                className={'size-3'}
                                                fill='gray'
                                            >
                                                <path
                                                    d={'M13 0L25 16h-8V25h-9v-9H0Z'}
                                                />
                                            </svg>
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox={'0 0 25 25'}
                                                className={'size-3'}
                                                fill='gray'
                                                transform={'rotate(180)'}
                                            >
                                                <path
                                                    d={'M13 0L25 16h-8V25h-9v-9H0Z'}
                                                />
                                            </svg>
                                        </Button>
                                        <Button
                                            onClick={() => {dispatch({horizSlider: 0})}}
                                            className={'border cursor-pointer rounded-sm bg-gray-100 flex items-center p-1 justify-center'}>
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox={'0 0 25 25'}
                                                className={'size-3'}
                                                fill='gray'
                                                transform={'rotate(-90)'}
                                            >
                                                <path
                                                    d={'M13 0L25 16h-8V25h-9v-9H0Z'}
                                                />
                                            </svg>
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox={'0 0 25 25'}
                                                className={'size-3'}
                                                fill='gray'
                                                transform={'rotate(90)'}
                                            >
                                                <path
                                                    d={'M13 0L25 16h-8V25h-9v-9H0Z'}
                                                />
                                            </svg>
                                        </Button>
                                        <Button
                                            onClick={() => {dispatch({zoomSlider: 100})}}
                                            className={'p-1 cursor-pointer rounded-sm bg-gray-100 text-sm border flex items-center justify-center'}>
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="6"
                                                 stroke="gray" className="size-3">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14"/>
                                            </svg>
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="6"
                                                 stroke="gray" className="size-3">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15"/>
                                            </svg>
                                        </Button>
                                    </div>
                                    <div className="flex items-center justify-start gap-5 mt-4 lg:mb-4">
                                        <Button
                                            onClick={()=>{
                                                dispatch({adjuster: false, horizSlider: 0, zoomSlider: 100, vertSlider: 0})
                                            }}
                                            className={' bg-red-300 py-1 rounded-lg border cursor-pointer w-20 font-semibold'}>Cancel</Button>
                                        <Button type={'submit'} className={'bg-[#cdffd9] cursor-pointer w-20 py-1 rounded-lg border-1 border-black font-semibold'}>Save</Button>
                                    </div>
                                </div>
                            </div>
                            <div className={'w-30 h-52.5 border rounded-lg overflow-hidden'}>
                                <img src={state.adjusterUrl} alt={'model pic preview'} className={'w-full object-contain'} />
                            </div>
                        </div>
                        :
                        <div
                        className={'flex items-center justify-center gap-2 pt-12'}>
                            <div className={'mb-5 min-h-52.5 min-w-45 border-2 border-dashed border-gray-500 rounded-lg bg-gray-100 flex items-center justify-center'}>
                                <p className={'text-sm font-semibold text-gray-600'}>Profile Image Preview</p>
                            </div>
                            <div className={'mb-5 min-h-52.5 min-w-45 border-2 border-dashed border-gray-500 rounded-lg bg-gray-100 flex items-center justify-center'}>
                                <p className={'text-sm font-semibold text-gray-600'}>Home Image Adjuster</p>
                            </div>
                        </div>
                    }
                    { state.format &&
                        <p className={'text-gray-600 text-sm w-90'}>{fullModelFormatting}</p>
                    }
                </div>
            </div>
        </form>
    )
}

export default ModelForm