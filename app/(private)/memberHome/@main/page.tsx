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
import {getSession} from "@/session/actions";
import ProfileForm from "@/app/(private)/memberHome/components/profileForm";
import {UserModel} from "@/types";

const Page=async () => {
    const session = await getSession();
    const userId = session._id;
    const user = User.find({_id: userId}, {__v: 0}).lean().then(e => {
        return e.map(obj => {
            return ({
                ...obj,
                // @ts-expect-error _id exists
                _id: obj._id.toString(),
            })
        })[0] as unknown as UserModel
    });

    return (
        <TabGroup className={'w-full min-h-[60dvh]'}>
            <StandardWrapper>
                <StandardLeftCol>
                    <TabList className={'flex flex-col items-start'}>
                        <StandardTab title={'Profile'}/>
                        <StandardTab title={'Display'}/>
                        <StandardTab title={'Links'}/>
                        <StandardTab title={'Credits'}/>
                        <StandardTab title={'Stream Card'}/>
                        <StandardTab title={'Schedule'}/>
                        <StandardTab title={'Merch'}/>
                        <StandardTab title={'Journal'}/>
                        <div className={'flex justify-center items-center w-full py-4'}>
                            <LogoutBtn/>
                        </div>
                    </TabList>
                </StandardLeftCol>
                <StandardMainCont>
                    <div className={'w-fit'}>
                        <TabPanels>
                            <TabPanel>
                                <p>a</p>
                            </TabPanel>
                            <TabPanel>
                                <Suspense fallback={<p>Loading...</p>}>
                                    <ProfileForm userPromise={user} />
                                </Suspense>
                            </TabPanel>
                        </TabPanels>
                    </div>
                </StandardMainCont>
            </StandardWrapper>
        </TabGroup>
    )
}

export default Page;