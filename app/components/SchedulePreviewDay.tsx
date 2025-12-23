import {IScheduleDate, IStream} from "@/types";
import data from "@/data.json";
const schedule: IScheduleDate[] = data.schedule;
import StreamSlot from "@/app/components/StreamSlot";
import {IFilterOptions} from "@/types";

interface SchedulePreviewDayProps {
    day:string;
    platforms:IFilterOptions[];
    streamers:IFilterOptions[];
}

const SchedulePreviewDay=({day, streamers, platforms}: SchedulePreviewDayProps)=>{
    const streams = schedule.find(obj=>obj.date === day);

    const filterStream=(stream:IStream)=>{
        if (!streamers.find(obj=>obj.text==stream.streamer)){
            return false;
        }
        if (stream.youtube && platforms.find((obj)=>obj.text=='youtube')){
            return true;
        }
        if (stream.twitch && platforms.find(obj=>obj.text=='twitch')){
            return true;
        }
        if (stream.iriam && platforms.find(obj=>obj.text=='iriam')){
            return true;
        }
    }

    return(
        <div className="overflow-y-hidden lg:overflow-y-auto min-h-min lg:max-h-70 lg:h-70 flex-1 max-lg:w-full text-black p-2 flex flex-col even:bg-gray-100 nth-5:bg-gray-100 nth-6:bg-white nth-7:bg-gray-100">
            <p className={'text-center text-lg font-bold border-b-1 border-gray-500 mb-2 grow-0'}>{day}</p>
            {
                !streams &&
                <div className={'grow-1 flex items-center justify-center'}>
                    <p className={'text-lg font-bold text-gray-600'}>No Streams Scheduled</p>
                </div>
            }
            {
                streams &&
                <div className={'flex flex-col gap-2'}>
                    {
                        streams.streams.filter(obj=>filterStream(obj)).map((stream, i)=>(
                            <StreamSlot stream={stream} key={i} />
                        ))
                    }
                </div>
            }
        </div>
    )
}

export default SchedulePreviewDay;