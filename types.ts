export interface IArticle {
    headline: string;
    body: string;
    image: string;
    date: string;
}

export interface IStream {
    time?: string;
    title: string;
    streamer: string;
    twitch: boolean;
    youtube: boolean;
    iriam: boolean;
    id?: string;
    date?: string;
    dateTime: string;
    hidden: boolean;
}

export interface IScheduleDate {
    dateTime: Date|string;
    streams: IStream[];
}

export interface IStreamerStyle {
    bgColor: string;
    pfp: string;
    nameHex: string;
    nameBg: string;
    textHex: string;
    pfpHex: string;
    borderHex: string;
}

export interface platformToggles{
    twitch: boolean;
    youtube: boolean;
    iriam: boolean;
}

export interface IMerchPreview{
    name: string;
    price: number;
    picture: string;
    streamer: string;
    streamerPfp: string;
    pfpHex: string;
    store: string;
    nameBg: string;
    nameHex: string;
}

export interface IMerchCategory{
    category: string;
    merch: IMerchPreview[];
}

export interface ICredit{
    title:string;
    credit: string;
}

export interface IStreamer{
    name:string;
    color1:string;
    color2:string;
    nameLogo?: string;
    description: string;
    credits:ICredit[];
    oshiMark?: string;
}

export interface INewsArticle{
    body:string;
    author:string;
    headerImage:string;
    headline:string;
}

export interface IFilterOptions{
    icon?:string;
    text:string;
}

export interface UserModel{
    _id:string;
    username:string;
    email:string;
    password:string;
    admin:boolean;
    streamer:boolean;
    urlShortcut?:string;
    pfpUrl:string;
    avatarUrl:string;
    hidden:boolean;
    twitch?: string;
    youtube?: string;
    iriam?: string;
    twitter?: string;
    bluesky?: string;
    publicEmail?: string;
    discord?: string;
    kofi?: string;
    throne?: string;
    patreon?: string;
    introduction?: string;
    oshiMark?: string;
    nameLogo?: string;
    mosaicColor1?: string;
    mosaicColor2?: string;
    pfpZoom?:number;
    pfpHPlacement?:number;
    pfpVPlacement?:number;
    avatarZoom?:number;
    avatarHPlacement?:number;
    avatarVPlacement?:number;
}