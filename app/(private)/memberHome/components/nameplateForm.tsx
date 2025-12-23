import {ChangeEvent, FormEvent, useReducer, useRef} from "react";
import {Button, Input} from "@headlessui/react";
import toast from "react-hot-toast";

const namePlateInfo = `Normally, your name will appear in plain text above the image of your model on your profile page. However, if you
                            have a stylized image of your name, you can upload it here and it will be displayed instead.
                            See the formatting guidelines for further information.`
const namePlateFormatting = `This image will be displayed within a container that is 300px wide and 60px high (a ratio of 5:1).
                             If your image is fewer than 60px tall or 300px wide, it may appear blurry or pixelated. If the ratio
                             of your image's width-to-height is not generally a 5:1 ratio, it may be appear shrunk and
                              not fill the entire container.`

interface NameplateFormProps {
    current:string|undefined;
}

const NameplateForm=({current}:NameplateFormProps)=>{
    const [state, dispatch] = useReducer(
        (state, newState) => ({...state, ...newState}),
        {
            preview:false,
            previewUrl:'',
            info:false,
            format:false,
            currentUrl:current
        }
    );
    const imageInputRef = useRef<HTMLInputElement>(null);
    const handleFileChange = (e:ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?e.target.files[0]:undefined
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => {
                dispatch({previewUrl: reader.result})
                dispatch({preview: true})
            }
            reader.readAsDataURL(file)
        }
    }

    async function attemptUpdateNameplate(e:FormEvent){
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
                        nameLogo: res.statusText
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
        if (state.previewUrl == current) {
            toast.error('no changes detected')
        } else {
            toast.promise(
                attemptUpdateNameplate(e),
                {
                    loading: 'Attempting to Update Name Logo...',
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
        <form onSubmit={attemptUpdateUser} onReset={()=>dispatch({preview:false})}>
            <p className={'block font-semibold'}>Current Image</p>
            <div className="h-15 aspect-5/1 border flex justify-center items-center">
                { current?
                    <img src={current} alt={'current name logo'} className={'h-full w-full object-contain'} />:
                    <p>No Logo Uploaded</p>
                }
            </div>
            <div className={'flex gap-1'}>
                <p className={'block font-semibold'}>Upload New Image</p>
                <Button
                    onClick={()=>{
                        dispatch({info: !state.info})
                    }}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="gray"
                         className="size-4 cursor-pointer">
                        <path fillRule="evenodd"
                              d="M15 8A7 7 0 1 1 1 8a7 7 0 0 1 14 0Zm-6 3.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM7.293 5.293a1 1 0 1 1 .99 1.667c-.459.134-1.033.566-1.033 1.29v.25a.75.75 0 1 0 1.5 0v-.115a2.5 2.5 0 1 0-2.518-4.153.75.75 0 1 0 1.061 1.06Z"
                              clipRule="evenodd"/>
                    </svg>
                </Button>
            </div>
            <div className={'grid'}>
                <div
                    className={'h-full w-[10ch] col-start-1 col-end-2 row-start-1 row-end-2 bg-gray-200 border-1 border-gray-600'}></div>
                <Input
                    ref={imageInputRef}
                    type={'file'}
                    onChange={handleFileChange}
                    accept={'image/*'}
                    className={'cursor-pointer row-start-1 row-end-2 col-start-1 col-end-2 ml-0.5'}/>
            </div>
            <Button
                onClick={()=>{
                    dispatch({format: !state.format})
                }}
                className={'underline text-gray-600 text-sm cursor-pointer w-fit'}>
                formatting guidelines
            </Button>
            { state.preview &&
                <div>
                    <p className={'font-semibold block'}>Preview</p>
                    <div className={'h-15 aspect-5/1 border-dashed border-gray-600 border-1'}>
                        <img src={state.previewUrl} alt={'name logo preview image'} className={'h-full w-full object-contain'} />
                    </div>
                    <div className="flex items-center justify-start gap-5 mt-4 lg:mb-4">
                        <Button type={'reset'} className={' bg-red-300 py-1 rounded-lg border cursor-pointer w-20 font-semibold'}>Cancel</Button>
                        <Button type={'submit'} className={'bg-[#cdffd9] cursor-pointer w-20 py-1 rounded-lg border-1 border-black font-semibold'}>Save</Button>
                    </div>
                </div>
            }
            { state.info &&
                <p className={'text-gray-600 text-sm w-50 mt-4'}>{namePlateInfo}</p>
            }
            { state.format &&
                <p className={'text-gray-600 text-sm w-50 mt-4'}>{namePlateFormatting}</p>
            }
        </form>
    )
}

export default NameplateForm;