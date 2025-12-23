interface StandardMainContProps{
    children:React.ReactNode,
}

const StandardMainCont =({children}:StandardMainContProps)=>(
    <div className={'grow-1 mx-4 lg:px-0 max-lg:w-9/10'}>
        {children}
    </div>
)

export default StandardMainCont;