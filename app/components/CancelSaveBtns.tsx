import {Button} from "@headlessui/react";

const CancelSaveBtns =()=> {
    return (
        <div className="flex items-center justify-start gap-5 mt-4 lg:mb-4">
            <Button type={'reset'} className={' bg-red-300 py-1 rounded-lg border cursor-pointer w-20 font-semibold'}>Cancel</Button>
            <Button type={'submit'} className={'bg-[#cdffd9] cursor-pointer w-20 py-1 rounded-lg border-1 border-black font-semibold'}>Save</Button>
        </div>
    )
}
export default CancelSaveBtns;