'use client'

import { useTRPC } from "@/trpc/client"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Alert, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { OctagonAlertIcon } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { toast } from "sonner"
import { MeetingGetOne } from "../../types"
import { meetingInsertSchema } from "../../schemas"
import { CommandSelect } from "@/components/command-select"
import { GeneratedAvatar } from "@/components/generated-avatar"
import { NewAgentDialog } from "@/modules/agents/ui/components/agent-dialog"
const getInitials = (name?: string) =>
    name
        ?.split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase() ?? "A";
interface MeetingFormProps {
    onSuccess?: (id?: string) => void
    onCancel?: () => void
    initialValues?: MeetingGetOne
}

export const MeetingForm = ({
    onSuccess, onCancel, initialValues
}: MeetingFormProps) => {
    const trpc = useTRPC()
    const queryClient = useQueryClient()
    const [openNewAgentDialog, setOpenNewAgentDialog] = useState(false);
    const [agentSearch, setAgentSearch] = useState("");
    const agents = useQuery(trpc.agents.getmany.queryOptions({
        pageSize: 100,
        search: agentSearch
    }),
    )

    const [error, setError] = useState<string | null>(null)

    const form = useForm<z.infer<typeof meetingInsertSchema>>({
        resolver: zodResolver(meetingInsertSchema),
        defaultValues: {
            name: initialValues?.name ?? "",
            agentId: initialValues?.agentId ?? ""
        }
    })

    const isEdit = !!initialValues?.id

    const createMeeting = useMutation(trpc.meetings.create.mutationOptions({
        onSuccess: (data) => {
            queryClient.invalidateQueries(trpc.meetings.getmany.queryOptions({}));
            if (initialValues?.id) {
                queryClient.invalidateQueries(trpc.meetings.getone.queryOptions({ id: initialValues.id }))
            }
            form.reset();
            onSuccess?.(data.id);
            toast.success("Meeting Added Success")
        },
        onError: (err) => {
            toast.error(err.message)
            setError(err.message || "Something went wrong creating the meeting.")
            // TODO: Check if error code is "FORBIDDEN", redirect to "/upgrade"
        }
    }))
    const updateMeeting = useMutation(trpc.meetings.update.mutationOptions({
        onSuccess: () => {
            queryClient.invalidateQueries(trpc.meetings.getmany.queryOptions({}));
            if (initialValues?.id) {
                queryClient.invalidateQueries(trpc.meetings.getone.queryOptions({ id: initialValues.id }))
            }
            form.reset();
            onSuccess?.();
            toast.success("Meeting Updated Success")
        },
        onError: (err) => {
            toast.error(err.message)
            setError(err.message || "Something went wrong creating the meeting.")
        }
    }))
    const isPending = createMeeting.isPending

    const onSubmit = (values: z.infer<typeof meetingInsertSchema>) => {
        setError(null)
        if (isEdit) {
            updateMeeting.mutate({
                id: initialValues.id,
                ...values
            })
        } else {
            createMeeting.mutate(values)
        }
    }

    return (
        <>
            <NewAgentDialog open={openNewAgentDialog} onOpenChange={setOpenNewAgentDialog} />

            <form id="meeting-form" className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
                <div className="flex flex-col gap-6">
                    <div className="grid gap-3">
                        <FieldGroup>
                            <Controller
                                name="name"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="meeting-name">
                                            Meeting Name
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id="meeting-name"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Enter meeting name"
                                            autoComplete="off"
                                            disabled={isPending}
                                        />
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                    </Field>
                                )}
                            />
                        </FieldGroup>
                        <FieldGroup>
                            <Controller
                                name="agentId"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="agent-name">
                                            Agent Name
                                        </FieldLabel>
                                        <CommandSelect options={(agents.data?.items ?? []).map((agent) => ({
                                            id: agent.id,
                                            value: agent.id,
                                            children: (
                                                <div>
                                                    <GeneratedAvatar
                                                        seed={agent.name}
                                                        variant="botttsNeutral"
                                                        className="size-6"
                                                    />
                                                    <span>{agent.name}</span>
                                                </div>
                                            )
                                        }))}
                                            onSelect={field.onChange}
                                            onSearch={setAgentSearch}
                                            value={field.value}
                                            placeholder="Select an Agent"
                                        />
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                    </Field>

                                )}
                            />
                        </FieldGroup>



                        {error && (
                            <Field orientation="horizontal">
                                <Alert className="bg-destructive/10 border-none">
                                    <OctagonAlertIcon className="h-4 w-4 text-destructive" />
                                    <AlertTitle>{error}</AlertTitle>
                                </Alert>
                            </Field>
                        )}
                    </div>
                    <FieldDescription>
                        Not found what you&apos;re looking for?{" "}
                        <button
                            type="button"
                            className="text-primary hover:underline"
                            onClick={() => setOpenNewAgentDialog(true)}
                        >
                            Create new agent
                        </button>
                    </FieldDescription>
                    <div className="flex gap-2 justify-between">
                        {onCancel && (
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={onCancel}
                                disabled={isPending}
                            >
                                Cancel
                            </Button>
                        )}
                        <Button
                            type="submit"
                            disabled={isPending}
                        >
                            {isPending ? "Saving..." : isEdit ? "Update Meeting" : "Create Meeting"}
                        </Button>
                    </div>
                </div>
            </form>
        </>

    )
}