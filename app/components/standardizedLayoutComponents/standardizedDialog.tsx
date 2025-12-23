import {Dialog, DialogPanel, DialogTitle} from "@headlessui/react";
import {Dispatch, SetStateAction} from "react";

interface StandardDialogProps {
    children:React.ReactNode;
    title:React.ReactNode;
    open:boolean;
    setOpen:Dispatch<SetStateAction<boolean>>;

}

const StandardDialog=({children, title,open,setOpen}:StandardDialogProps)=>{
    return(
        <Dialog open={open} onClose={() => setOpen(false)} className="relative z-500">
            <div className="fixed inset-0 flex w-screen items-center justify-center p-4 backdrop-brightness-50">
                <DialogPanel className="max-w-[90vw] space-y-4 rounded-sm bg-white p-12">
                    <DialogTitle className="font-bold text-xl">{title}</DialogTitle>
                    {children}
                </DialogPanel>
            </div>
        </Dialog>
    )
}

export default StandardDialog