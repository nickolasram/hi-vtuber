'use client'
import {Dialog, DialogPanel, Label, Field, Input, Button, DialogTitle} from "@headlessui/react";
import {useState} from "react";

const AddUserBtn =()=>{
    const [isOpen, setIsOpen] = useState(false);
    return(
        <div>
            <Button className="border py-1 px-2 cursor-pointer"
            onClick={()=>setIsOpen(true)}>
                Add User
            </Button>
            <Dialog open={isOpen} onClose={()=>setIsOpen(false)} className="relative z-500">
                <div className="fixed inset-0 flex w-screen items-center justify-center p-4 backdrop-brightness-50">
                    <DialogPanel className="max-w-[90vw] space-y-4 rounded-sm bg-white p-12">
                        <DialogTitle className="font-bold">Add User</DialogTitle>
                    </DialogPanel>
                </div>
            </Dialog>
        </div>
    )
}

export default AddUserBtn