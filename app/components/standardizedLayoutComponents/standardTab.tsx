import {Tab} from "@headlessui/react";

interface StandardTabProps{
    title:string;
    disabled?:boolean;
}

const tabStyle = 'cursor-pointer border-b-1 border-gray-300 w-full text-start data-selected:text-black text-gray-600 disabled:text-gray-400 pl-4 text-xl py-4 font-semibold hover:text-gray-800 disabled:bg-gray-100';

const StandardTab=({title,disabled}:StandardTabProps)=>{
    return (
        <Tab disabled={disabled} className={tabStyle}>
            <p>{title}</p>
        </Tab>
    )
}

export default StandardTab;