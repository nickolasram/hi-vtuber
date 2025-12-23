"use client";

import {createContext, Dispatch, ReactNode, SetStateAction, useContext, useState} from "react";

type StreamerContextType = {
    streamer: string|undefined;
    setStreamer:Dispatch<SetStateAction<string|undefined>>;
}

const StreamerProfileContext = createContext<StreamerContextType|undefined>(undefined);

export function StreamerProfileProvider({ children }: {children: ReactNode}) {
    const [streamer, setStreamer] = useState<string|undefined>(undefined);

    return (
        <StreamerProfileContext.Provider value={{streamer, setStreamer}}>
            {children}
        </StreamerProfileContext.Provider>
    )
}

export function useStreamerProfileContext(){
    const context = useContext(StreamerProfileContext);
    if (context === undefined) {
        throw new Error("useStreamerProfileContext must be used within a StreamerProfileProvider");
    }
    return context;
}