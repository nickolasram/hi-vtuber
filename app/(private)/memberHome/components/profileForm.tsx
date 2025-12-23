"use client"

import {Button} from "@headlessui/react";
import {ChromePicker} from 'react-color';
import {useEffect, use, SetStateAction, useReducer} from "react";
import {UserModel} from "@/types";
import AvatarDisplay from "@/app/components/avatarDisplay";
import StandardDialog from "@/app/components/standardizedLayoutComponents/standardizedDialog";
import PfpForm from "@/app/(private)/memberHome/components/pfpForm";
import NameplateForm from "@/app/(private)/memberHome/components/nameplateForm";
import ModelForm from "@/app/(private)/memberHome/components/modelForm";
import toast from "react-hot-toast";

const ImageButton = ({upload, onClick}: { upload: boolean, onClick: () => void }) => {
    return (
        <Button
            onClick={onClick}
            className={'w-full cursor-pointer'}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                 stroke="currentColor" className="size-8 mx-auto">
                <path strokeLinecap="round" strokeLinejoin="round"
                      d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z"/>
                <path strokeLinecap="round" strokeLinejoin="round"
                      d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z"/>
            </svg>
            <p className={'text-sm'}>{upload ? "upload" : "edit"}</p>
        </Button>
    )
}

const ProfileForm = ({userPromise}: { userPromise: Promise<UserModel> }) => {
    const user = use(userPromise);
    const [state, dispatch] = useReducer(
        (state, newState) => ({...state, ...newState}),
        {
            open:false,
            dialog:'',
            isRendered:false,
            hexValue1:user.mosaicColor1,
            hexValue2:user.mosaicColor2,
        }
    );
    const handleChangeComplete = (color: { hex: SetStateAction<string>; }) => {
        dispatch({hexValue1:color.hex})
    }
    const handleChangeComplete2 = (color: { hex: SetStateAction<string>; }) => {
        dispatch({hexValue2:color.hex})
    }
    useEffect(()=>{
        dispatch({isRendered: true})
    },[])
    async function attemptUpdateMosaic(){
        const response = await fetch('/api/updateUser', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                mosaicColor1: state.hexValue1,
                mosaicColor2: state.hexValue2,
            }),
        }).then(async res => {
            if (res.ok) {
                return res.json()
            } else {
                console.log(res)
                throw new Error(`${res.statusText}`)
            }
        })
    }
    async function saveColors(){
        if (state.hexValue1 == user.mosaicColor1
            && state.hexValue2 == user.mosaicColor2
        ) {
            toast.error('no changes detected')
        } else {
            toast.promise(
                attemptUpdateMosaic(),
                {
                    loading: 'Attempting to Update Colors...',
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
        <div>
            <h3 className={'font-semibold text-xl hidden'}>General Profile</h3>
            <div className={'grid grid-rows-[repeat(3,min-content)] grid-cols-[50px_min-content_50px]'}>
                {/*Central column -- main content*/}
                <div className={'col-start-2 row-start-1 mb-5'}>
                    <div  className={'items-center flex flex-col'}>
                        <p className={'text-lg font-semibold self-start w-full'}>PFP Preview</p>
                        <div className={'flex gap-2'}>
                            <div className={'size-24 border rounded-lg overflow-hidden'}>
                                <img
                                    src={user.pfpUrl}
                                    alt={'streamer pfp'}
                                    style={{
                                        width: `${user.pfpZoom}%`,
                                        minWidth: `${user.pfpZoom}%`,
                                        position: 'relative',
                                        bottom: `${user.pfpVPlacement}%`,
                                        left: `${user.pfpHPlacement}%`,
                                    }}
                                />
                            </div>
                            <div className={'size-12 border rounded-full overflow-hidden'}>
                                <img
                                    src={user.pfpUrl}
                                    alt={'streamer pfp'}
                                    style={{
                                        width: `${user.pfpZoom}%`,
                                        minWidth: `${user.pfpZoom}%`,
                                        position: 'relative',
                                        bottom: `${user.pfpVPlacement}%`,
                                        left: `${user.pfpHPlacement}%`,
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div  className={'col-start-2 row-start-2 mb-5'}>
                    <div className={'items-center flex flex-col'}>
                        <p className={'text-lg font-semibold self-start'}>Model & Name Image Preview</p>
                        { !user.nameLogo &&
                            <div className={'w-60 h-12 flex justify-center items-center'}>
                                <p>No Name Image</p>
                            </div>
                        }
                        <AvatarDisplay animation={'none'} color1={state.hexValue1} color2={state.hexValue2} avatarSrc={user.avatarUrl} nameplateSrc={user.nameLogo} />
                    </div>
                </div>
                <div  className={'col-start-2 row-start-3 mb-5'}>
                    <div className={'items-center flex flex-col'}>
                        <p className={'text-lg font-semibold self-start'}>Mosaic Colors</p>
                        <div className={'flex gap-4 lg:flex-row flex-col'}>
                            {state.isRendered &&
                                <>
                                    <ChromePicker color={state.hexValue1} onChangeComplete={handleChangeComplete} disableAlpha={true}/>
                                    <ChromePicker color={state.hexValue2} onChangeComplete={handleChangeComplete2} disableAlpha={true} />
                                </>
                            }
                        </div>
                        <div className="flex justify-end w-full m-5 gap-5">
                            <Button
                                onClick={()=>{
                                    dispatch({
                                        hexValue1:user.mosaicColor1,
                                        hexValue2:user.mosaicColor2,
                                    })
                                }}
                                className={' bg-red-300 py-1 rounded-lg border cursor-pointer w-30 font-semibold'}>Reset Colors</Button>
                            <Button
                                 onClick={saveColors}
                                className={'bg-[#cdffd9] cursor-pointer py-1 rounded-lg border-1 w-30 border-black font-semibold'}>Save Colors</Button>
                        </div>
                    </div>
                </div>
                {/*right column*/}
                <div className={' h-full w-full col-start-3 row-start-1 flex flex-col'}>
                    <div className={'w-full h-full pt-[30px]'}>
                        <ImageButton
                            onClick={()=>{dispatch({dialog:"Edit PFP"});dispatch({open:true})}}
                            upload={false} />
                    </div>
                </div>
                <div className={'h-full w-full col-start-3 row-start-2 flex flex-col'}>
                    <div className={'w-full h-12  grow-0 mt-[30px]'}>
                        <ImageButton
                            onClick={()=>{dispatch({dialog:"Edit Name Logo"});dispatch({open:true})}}
                            upload={!user.nameLogo} />
                    </div>
                    <div className={'w-full  grow-1 pt-5'}>
                        <ImageButton
                            onClick={()=>{dispatch({dialog:"Edit Model"});dispatch({open:true})}}
                            upload={false} />
                    </div>
                </div>
            </div>
            <StandardDialog title={state.dialog} open={state.open} setOpen={()=>dispatch({open:false})}>
                { state.dialog == "Edit PFP" ?
                  <PfpForm url={user.pfpUrl} pfpZoom={user.pfpZoom!} pfpHPlacement={user.pfpHPlacement!} pfpVPlacement={user.pfpVPlacement!} /> :
                  state.dialog == "Edit Name Logo" ?
                  <NameplateForm current={user.nameLogo} /> :
                  <ModelForm url={user.avatarUrl} avatarVPlacement={user.avatarVPlacement!} avatarHPlacement={user.avatarHPlacement!} avatarZoom={user.avatarZoom!}/>
                }
            </StandardDialog>
        </div>
    )
}

export default ProfileForm