"use client"

import {Input, Field, Label, Description} from "@headlessui/react";
import CancelSaveBtns from "@/app/components/CancelSaveBtns";
import {useState} from "react";

const heading3Style = 'font-bold text-lg mb-2 text-gray-800';
const labelStyle = 'block font-semibold mt-3'

const exampleInitialValues = {
    twitch: "twitch.com/sponsored",
    youtube: "youtube.com/sponsored",
    iriam: "",
    twitter: "",
    bluesky: "bluesky.com/sponsored",
    email: "sponsored@gmail.com",
    discord: "",
    kofi: "kofi.com/sponsored",
    throne: "throne.com/sponsored",
    patreon: ""
}

const LinksForm=()=>{
    const [twitch, setTwitch] = useState<string>(exampleInitialValues.twitch)
    const [youtube, setYoutube] = useState<string>(exampleInitialValues.youtube)
    const [iriam, setIriam] = useState<string>(exampleInitialValues.iriam)
    const [twitter, setTwitter] = useState<string>(exampleInitialValues.twitter)
    const [bluesky, setBluesky] = useState<string>(exampleInitialValues.bluesky)
    const [email, setEmail] = useState<string>(exampleInitialValues.email)
    const [discord, setDiscord] = useState<string>(exampleInitialValues.discord)
    const [kofi, setKofi] = useState<string>(exampleInitialValues.kofi)
    const [throne, setThrone] = useState<string>(exampleInitialValues.throne)
    const [patreon, setPatreon] = useState<string>(exampleInitialValues.patreon)

    const resetToDefault = () => {
        setTwitch(exampleInitialValues.twitch);
        setYoutube(exampleInitialValues.youtube);
        setIriam(exampleInitialValues.iriam);
        setTwitter(exampleInitialValues.twitter);
        setBluesky(exampleInitialValues.bluesky);
        setEmail(exampleInitialValues.email);
        setDiscord(exampleInitialValues.discord);
        setKofi(exampleInitialValues.kofi);
        setPatreon(exampleInitialValues.patreon);
        setThrone(exampleInitialValues.throne);
    }
    const saveValues =()=>{
        console.log({
            twitch: twitch,
            youtube: youtube,
            iriam: iriam,
            twitter: twitter,
            bluesky: bluesky,
            email: email,
            discord: discord,
            kofi: kofi,
            throne: throne,
            patreon: patreon
        })
    }

    return(
        <div className="w-full min-h-10">
            <h3 className={'font-semibold text-xl mb-2'}>Links</h3>
            <form
              className={'flex lg:flex-row flex-col items-stretch justify-start lg:gap-5'}
              onReset={(e)=>{
                  e.preventDefault();
                  resetToDefault();
              }}
              onSubmit={(e)=>{
                  e.preventDefault();
                  saveValues();
              }}
            >
                <div className="lg:max-w-1/2">
                    <h4 className={heading3Style}>Socials/Contacts</h4>
                    <Field>
                        <Label className={labelStyle}>Twitch</Label>
                        <Input
                            type={'url'}
                            value={twitch}
                            onChange={(e)=>{setTwitch(e.target.value)}}
                            name="full_name"
                            className="border-1 border-black rounded-sm pl-2 w-80" />
                    </Field>
                    <Field>
                        <Label className={labelStyle}>Youtube</Label>
                        <Input
                            type={'url'}
                            value={youtube}
                            onChange={(e)=>{setYoutube(e.target.value)}}
                            name="full_name"
                            className="border-1 border-black pl-2 rounded-sm w-80" />
                    </Field>
                    <Field>
                        <Label className={labelStyle}>Iriam</Label>
                        <Input
                            type={'url'}
                            value={iriam}
                            onChange={(e)=>{setIriam(e.target.value)}}
                            name="full_name"
                            className="border-1 border-black pl-2 rounded-sm w-80" />
                    </Field>
                    <Field>
                        <Label className={labelStyle}>Twitter</Label>
                        <Input
                            type={'url'}
                            value={twitter}
                            onChange={(e)=>{setTwitter(e.target.value)}}
                            name="full_name"
                            className="border-1 border-black pl-2 rounded-sm w-80" />
                    </Field>
                    <Field>
                        <Label  className={labelStyle}>BlueSky</Label>
                        <Input
                            type={'url'}
                            value={bluesky}
                            onChange={(e)=>{setBluesky(e.target.value)}}
                            name="full_name"
                            className="border-1 border-black pl-2 rounded-sm w-80" />
                    </Field>
                    <Field>
                        <Label  className={labelStyle}>Email</Label>
                        <Description className={'text-sm text-gray-600 lg:max-w-2/3'}>This will be publicly available; only include if you&#39;re okay providing your email address to anyone.</Description>
                        <Input
                            type={'url'}
                            value={email}
                            onChange={(e)=>{setEmail(e.target.value)}}
                            name="full_name"
                            className="border-1 border-black pl-2 rounded-sm w-80" />
                    </Field>
                    <Field className={'mb-3'}>
                        <Label  className={labelStyle}>Discord</Label>
                        <Description className={'text-sm text-gray-600 lg:max-w-2/3'}>This will be publicly available; only include if your Discord is intended to be public.</Description>
                        <Input
                            type={'url'}
                            value={discord}
                            onChange={(e)=>{setDiscord(e.target.value)}}
                            name="full_name"
                            className="border-1 border-black pl-2 rounded-sm w-80" />
                    </Field>
                </div>
                <div className="flex flex-col justify-between">
                    <div>
                        <h4 className={heading3Style}>Support</h4>
                        <Field>
                            <Label  className={labelStyle}>Ko-Fi</Label>
                            <Input
                                type={'url'}
                                value={kofi}
                                onChange={(e)=>{setKofi(e.target.value)}}
                                name="full_name"
                                className="border-1 border-black pl-2 rounded-sm w-80" />
                        </Field>
                        <Field>
                            <Label  className={labelStyle}>Throne</Label>
                            <Input
                                type={'url'}
                                value={throne}
                                onChange={(e)=>{setThrone(e.target.value)}}
                                name="full_name"
                                className="border-1 border-black pl-2 rounded-sm w-80" />
                        </Field>
                        <Field>
                            <Label  className={labelStyle}>Patreon</Label>
                            <Input
                                type={'url'}
                                value={patreon}
                                onChange={(e)=>{setPatreon(e.target.value)}}
                                name="full_name"
                                className="border-1 border-black pl-2 rounded-sm w-80" />
                        </Field>
                    </div>
                    <CancelSaveBtns />
                </div>
            </form>
        </div>
    )
}

export default LinksForm;