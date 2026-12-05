import {z} from "zod";

export const projectSchema = z.object({
    title: z.string().trim().min(1, "project.form.titleRequired"),
    description: z.string().trim().optional(),
})

export type ProjectFormValues = z.infer<typeof projectSchema>