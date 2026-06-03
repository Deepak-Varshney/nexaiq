import { z } from "zod";

export const meetingInsertSchema = z.object({
    name: z.string().min(1, { error: "Name is required" }),
    agentId: z.string().min(1, { error: "Agent is required" })
})
export const meetingupdateSchema = meetingInsertSchema.extend({
    id: z.string().min(1, { error: "Id is required" })
})