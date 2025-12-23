import StandardWrapper from "@/app/components/standardizedLayoutComponents/StandardWrapper";
import StandardMainCont from "@/app/components/standardizedLayoutComponents/StandardMainCont";
import StandardLeftCol from "@/app/components/standardizedLayoutComponents/StandardLeftCol";
import StandardTab from "@/app/components/standardizedLayoutComponents/standardTab";
import {
    TabGroup,
    TabList,
    TabPanel,
    TabPanels
} from "@headlessui/react";
import LogoutBtn from "@/app/components/logoutBtn";
import {User} from '@/models/user'
import {Suspense} from 'react'
import UserList from "@/app/(private)/admin/components/userList";
import AddUserBtn from '@/app/(private)/admin/components/addUserBtn'

const Page=()=>{
    const users = User.find({}, {__v:0}).lean().then(e=>{
        return e.map(obj=>{
            return({
                ...obj,
                // @ts-expect-error _id exists
                _id:obj._id.toString(),
            })
        })
    });

    return(
        <TabGroup className={'w-full min-h-[60dvh]'}>
            <StandardWrapper>
                <StandardLeftCol>
                    <TabList className={'flex flex-col items-start'}>
                        <StandardTab title={'Users'} />
                        <StandardTab title={'News'}  />
                        <div className={'flex justify-center items-center w-full py-4'}>
                            <LogoutBtn />
                        </div>
                    </TabList>
                </StandardLeftCol>
                <StandardMainCont>
                    <div className={'w-fit'}>
                        <TabPanels>
                            <TabPanel>
                                <Suspense fallback={<p>LOADING...</p>}>
                                    {/*@ts-expect-error assuming the incorrect type*/}
                                    <UserList users={(users)} />
                                </Suspense>
                                <div className={'border pb-1 pt-2 pl-2'}>
                                    <AddUserBtn />
                                </div>
                            </TabPanel>
                            <TabPanel>
                                <p>b</p>
                            </TabPanel>
                        </TabPanels>
                    </div>
                </StandardMainCont>
            </StandardWrapper>
        </TabGroup>
    )
}

export default Page;