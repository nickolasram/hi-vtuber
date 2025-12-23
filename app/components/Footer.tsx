const Footer=()=>(
    <div className={'w-full bg-[#cdffd9] gap-5 flex flex-col lg:flex-row lex justify-between h-min p-4 pb-8 mt-6 text-gray-500'}>
        <div>
            <p className={'underline'}>About Us</p>
            <p>Copyright HI! VTuber Expo</p>
            <p>website by SponsoredBySubway</p>
            <p className={'underline'}><a href={'/memberHome'}>For Members</a></p>
        </div>
        <div className={'lg:w-4/10'}>
            <p>If you are a VTuber interested in joining <span className={'font-bold'}>HI! Vtuber Expo</span>,</p>
            <p className={'mb-3'}>submit your details via <span className={'text-gray-600 underline'}>this application</span> here!</p>
            <p>For all other inquiries, contact us via email at <span className={'text-gray-600'}>hivtuberexpo@gmail.com</span>!</p>
        </div>
    </div>
)

export default Footer;