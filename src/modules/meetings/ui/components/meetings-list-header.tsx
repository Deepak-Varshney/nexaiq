'use client'

import { Button } from "@/components/ui/button"
import { PlusIcon, XCircleIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { NewMeetingDialog } from "./meeting-dialog"

export const MeetingssListHeader = () => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    return (
        <>
            <NewMeetingDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
            <div className="py-4 px-4 md:px-8 flex flex-col gap-y-4">
                <div className="flex items-center justify-between">
                    <h5 className="font-medium text-xl">My Meetings</h5>
                    <Button onClick={() => { setIsDialogOpen(prev => !prev) }}>
                        <PlusIcon />
                        <span>New Meeting</span>
                    </Button>
                </div>
                <div className="flex items-center gap-x-2 p-1">
                    // TODO: filters
                </div>
            </div>
        </>
    )
}