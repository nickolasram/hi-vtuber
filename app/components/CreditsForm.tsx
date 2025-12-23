import ListInputField from "@/app/components/ListInputField";
import {ICredit} from '@/types'

const exampleCredits:ICredit[]=[
    {
        title:"3D Model",
        credit: "Nail Clipper"
    },
    {
        title:"2D Model",
        credit: "Null Void Barbatos"
    }
]

const CreditsForm=()=>{
    return(
        <div>
            <h3 className={'font-semibold text-xl'}>Credits</h3>
            <ListInputField initialValues={exampleCredits} />
        </div>
    )
}

export default CreditsForm;