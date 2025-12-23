"use client"

import {IFilterOptions} from "@/types";
import {Checkbox, Field, Label, Button} from "@headlessui/react";
import {Dispatch, SetStateAction, useState} from "react";
import iriamIcon from '@/public/images/IRIAMSmall.png'

interface FilterContainerProps {
    category: string;
    options: IFilterOptions[];
    optionPool: IFilterOptions[];
    setOptions: Dispatch<SetStateAction<IFilterOptions[]>>;
    toggleAll?: () => void;
}
const FilterContainer=({category,options,optionPool, setOptions, toggleAll}:FilterContainerProps)=>{
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="mt-5 max-lg:min-w-fit mx-2 max-lg:mr-2 max-lg:px-2 max-lg:h-full lg:mt-4">
            <p className={'font-bold lg:pl-2 border-b-4 border-[#cdffd9] max-lg:text-center'}>{category}</p>
            <div className={'flex items-center justify-center'}>
                <button
                    onClick={(e)=> {
                        e.preventDefault();
                        setIsOpen(!isOpen);
                    }}
                    className={'lg:hidden cursor-pointer hover:underline border-4 border-t-0 border-[#cdffd9] rounded-b-md px-1 bg-gray-100'}
                >
                    open filter
                </button>
            </div>
            <div className={`${isOpen?'absolute top-0 left-0 h-screen w-screen flex justify-center items-center z-199  backdrop-brightness-50':'max-lg:hidden'}`}>
                <div className={`${isOpen?'bg-white w-1/2':'max-lg:hidden'}`}>
                {isOpen &&
                    <div className={'flex items-center justify-between px-4 border-b-4 border-[#cdffd9] font-bold'}>
                        <p>{category}</p>
                        <svg
                            onClick={() => {
                                setIsOpen(false)
                            }}
                            xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                             stroke="currentColor" className="size-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12"/>
                        </svg>
                    </div>
                }
                    {optionPool.map((option, index) => (
                        <Field className={'flex items-center gap-1 cursor-pointer ml-2'} key={index}>
                            <Checkbox
                                checked={options.includes(option)}
                        onChange={(e) => {
                            if (e) {
                                setOptions([...options, option]);
                            } else {
                                setOptions(options.filter(obj=>obj!=option));
                            }
                        }
                        }
                        className="group block size-4 rounded border-1 border-black bg-white data-checked:border-gray-500 data-checked:bg-black"
                    >
                        {/* Checkmark icon */}
                        <svg className="stroke-white opacity-0 group-data-checked:opacity-100" viewBox="0 0 14 14" fill="none">
                            <path d="M3 8L6 11L11 3.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </Checkbox>
                    {
                        !option.icon &&
                        <Label className={'text-nowrap my-1'}>{option.text}</Label>
                    }
                    { option.icon && option.icon == 'iriam' &&
                        <img src={iriamIcon.src} className={'size-6 my-1 ml-1'} alt={'iriam icon'} />
                    }
                    { option.icon && option.icon == 'youtube' &&
                        <svg viewBox="5.368 5.414 53.9 53.9" className={'size-6 my-1 ml-1'} xmlns="http://www.w3.org/2000/svg"><path fill="#FFF" d="M41.272 31.81c-4.942-2.641-9.674-5.069-14.511-7.604v15.165c5.09-2.767 10.455-5.301 14.532-7.561h-.021z"/><path fill="#E8E0E0" d="M41.272 31.81c-4.942-2.641-14.511-7.604-14.511-7.604l12.758 8.575c.001 0-2.324 1.289 1.753-.971z"/><path fill="#CD201F" d="M27.691 51.242c-10.265-.189-13.771-.359-15.926-.803-1.458-.295-2.725-.95-3.654-1.9-.718-.719-1.289-1.816-1.732-3.338-.38-1.268-.528-2.323-.739-4.9-.323-5.816-.4-10.571 0-15.884.33-2.934.49-6.417 2.682-8.449 1.035-.951 2.239-1.563 3.591-1.816 2.112-.401 11.11-.718 20.425-.718 9.294 0 18.312.317 20.426.718 1.689.317 3.273 1.267 4.203 2.492 2 3.146 2.035 7.058 2.238 10.118.084 1.458.084 9.737 0 11.195-.316 4.836-.57 6.547-1.288 8.321-.444 1.12-.823 1.711-1.479 2.366a7.085 7.085 0 0 1-3.76 1.922c-8.883.668-16.426.813-24.987.676zM41.294 31.81c-4.942-2.641-9.674-5.09-14.511-7.625v15.166c5.09-2.767 10.456-5.302 14.532-7.562l-.021.021z"/></svg>
                    }
                    { option.icon && option.icon == 'twitch' &&
                        <svg id="Layer_1" xmlns="http://www.w3.org/2000/svg"
                             x="0px" y="0px"
                             viewBox="0 0 2400 2800"
                             className={'size-6 my-1 ml-1'}
                        >
                            <title>Twitch logo</title>
                            <g>
                                <polygon fill={'#FFFFFF'} points="2200,1300 1800,1700 1400,1700 1050,2050 1050,1700 600,1700 600,200 2200,200 	"/>
                                <g>
                                    <g id="Layer_1-2">
                                        <path className="st1" fill={'#9146FF'} d="M500,0L0,500v1800h600v500l500-500h400l900-900V0H500z M2200,1300l-400,400h-400l-350,350v-350H600V200h1600
                                V1300z"/>
                                        <rect x="1700" y="550" className="st1" width="200" height="600" fill={'#9146FF'}/>
                                        <rect x="1150" y="550" className="st1" width="200" height="600" fill={'#9146FF'}/>
                                    </g>
                                </g>
                            </g>
                        </svg>
                    }

                </Field>
            ))
            }
            { toggleAll &&
                <Button
                    className={'ml-2 cursor-pointer'}
                    onClick={toggleAll}
                >
                    <p
                        className={'text-gray-600'}
                    >
                        Toggle All
                    </p>
                </Button>
            }
                </div>
            </div>
        </div>
    )
}

export default FilterContainer;