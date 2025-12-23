'use client'
import {ICredit} from '@/types'

interface ListInputFieldProps {
    initialValues:ICredit[]
}

const ListInputField =({initialValues}: ListInputFieldProps)=>{
    return (
        <div className={' border-1 border-black w-100 rounded-sm'}>
            { initialValues.map((entry, i) => {
                return (
                    <div className={'even:bg-gray-100'} key={i}>
                        <div className={'w-full flex gap-2 items-center pl-2'}>
                            <input
                                disabled={true}
                                defaultValue={entry.title}
                                className={'w-73.25'}/>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="GoldenRod"
                                 className="size-5">
                                <path
                                    d="m2.695 14.762-1.262 3.155a.5.5 0 0 0 .65.65l3.155-1.262a4 4 0 0 0 1.343-.886L17.5 5.501a2.121 2.121 0 0 0-3-3L3.58 13.419a4 4 0 0 0-.885 1.343Z"/>
                            </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="DarkSlateGray"
                                 className="size-5">
                                <path d="M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/>
                                <path fillRule="evenodd"
                                      d="M.664 10.59a1.651 1.651 0 0 1 0-1.186A10.004 10.004 0 0 1 10 3c4.257 0 7.893 2.66 9.336 6.41.147.381.146.804 0 1.186A10.004 10.004 0 0 1 10 17c-4.257 0-7.893-2.66-9.336-6.41ZM14 10a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"
                                      clipRule="evenodd"/>
                            </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="DarkRed"
                                 className="size-5 mr-3">
                                <path fillRule="evenodd"
                                      d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM8.28 7.22a.75.75 0 0 0-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 1 0 1.06 1.06L10 11.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L11.06 10l1.72-1.72a.75.75 0 0 0-1.06-1.06L10 8.94 8.28 7.22Z"
                                      clipRule="evenodd"/>
                            </svg>
                        </div>
                        <div className={'w-full flex gap-2 items-center pl-2'}>
                            <input disabled={true} defaultValue={entry.credit} className={'w-73.25'}/>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="GoldenRod"
                                 className="size-5">
                                <path
                                    d="m2.695 14.762-1.262 3.155a.5.5 0 0 0 .65.65l3.155-1.262a4 4 0 0 0 1.343-.886L17.5 5.501a2.121 2.121 0 0 0-3-3L3.58 13.419a4 4 0 0 0-.885 1.343Z"/>
                            </svg>
                        </div>
                    </div>
                )
            })
            }
            <div className={'flex items-center gap-2 border-t-1 border-black'}>
                <input type={'text'} className={'pl-2 w-89.25'} placeholder={'Credit Title'}/>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="ForestGreen"
                     className="size-5">
                    <path fillRule="evenodd"
                          d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm.75-11.25a.75.75 0 0 0-1.5 0v2.5h-2.5a.75.75 0 0 0 0 1.5h2.5v2.5a.75.75 0 0 0 1.5 0v-2.5h2.5a.75.75 0 0 0 0-1.5h-2.5v-2.5Z"
                          clipRule="evenodd"/>
                </svg>
            </div>
            <div className={'flex items-center gap-2'}>
                <input type={'text'} className={'pl-2 w-89.25'} placeholder={'Credit Name'} />
            </div>
        </div>
    )
}

export default ListInputField;