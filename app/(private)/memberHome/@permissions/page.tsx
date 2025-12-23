const Page=()=>{
    return(
        <div className="w-full min-h-[80dvh] flex justify-center items-center">
            <p>Hello, mod! <a href={'/admin'} className={'underline'}>Click here to go to the admin page.</a></p>
        </div>
    )
}

export default Page;