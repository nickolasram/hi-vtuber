interface StandardLeftColProps{
    children:React.ReactNode,
}

const StandardLeftCol =({children}:StandardLeftColProps)=>(
    <div className={'[scrollbar-width:thin] max-h-[80vh] max-lg:h-25 max-lg:overflow-x-auto flex lg:overflow-y-auto lg:flex-col flex-row lg:border-r-8  border-0 max-lg:border-b-8 border-[#94b9ff] w-screen lg:w-70 lg:min-w-50 grow-0'}>
        {children}
    </div>
)

export default StandardLeftCol;