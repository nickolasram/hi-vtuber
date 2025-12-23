const Page=()=>{
    return(
        <div className="w-full min-h-[80dvh] flex justify-center items-center">
            <p>This page is only accessible to those with admin permissions.
            If you believe you should have access to this page, please contact an
            admin so we can give yo the proper permissions. <a href={'/profile'}>Click here to go back
            to the regular profile page.</a></p>
        </div>
    )
}

export default Page;