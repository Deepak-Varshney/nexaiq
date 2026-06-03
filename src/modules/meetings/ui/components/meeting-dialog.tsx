import { ResponsiveDialog } from "@/components/responsive-dialoge";
import { MeetingForm } from "./meeting-form";
import { MeetingGetOne } from "../../types";
import { useRouter } from "next/navigation";

interface NewMeetingDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;

}
interface EditMeetingDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    initialValues?: MeetingGetOne;

}

export const NewMeetingDialog = ({ open, onOpenChange }: NewMeetingDialogProps) => {
    const router = useRouter();
    return (
        <ResponsiveDialog open={open} onOpenChange={onOpenChange} title="New Meeting" description="Create a new Meeting" >
            <MeetingForm onCancel={() => onOpenChange(false)} onSuccess={(id) => {onOpenChange(false); router.push(`/meetings/${id}`)}} />
        </ResponsiveDialog>
    )
}
export const EditMeetingDialog = ({ open, onOpenChange
    , initialValues
}: EditMeetingDialogProps) => {
    return (
        <ResponsiveDialog open={open} onOpenChange={onOpenChange} title="New Meeting" description="Create a new Meeting" >
            <MeetingForm initialValues={initialValues} onCancel={() => onOpenChange(false)} onSuccess={() => onOpenChange(false)} />
        </ResponsiveDialog>
    )
}