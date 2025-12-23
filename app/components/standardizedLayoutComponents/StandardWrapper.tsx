interface StandardWrapperProps{
    children:React.ReactNode,
}

const StandardWrapper =({children}:StandardWrapperProps)=>(
    <div className={'flex flex-col gap-5 lg:flex-row mx-auto lg:max-w-9/10 justify-center items-center lg:justify-between lg:items-start lg:mt-6'}>
        {children}
    </div>
)

export default StandardWrapper;