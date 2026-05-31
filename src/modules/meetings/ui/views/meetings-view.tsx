'use client'

import { useTRPC } from "@/trpc/client"
import { useSuspenseQuery } from "@tanstack/react-query"

export const MeetingsView=()=>{
    const trpc = useTRPC()
    const {data} = useSuspenseQuery(trpc.meetings.getmany.queryOptions({}));
    return(
        <div>
            {JSON.stringify(data)}
        </div>
    )
}