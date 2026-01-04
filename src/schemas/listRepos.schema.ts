import {z} from "zod";

/**
 * MCP Input Schema
 * (AI must follow this)
 */
export const ListReposInputSchema = z.object({
    owner: z.string().min(1)
});

/**
 * MCP Output Schema
 * (AI can rely on this)
 */
export const RepoSchema = z.object({
    name: z.string(),
    private: z.boolean(),
    url: z.string(),
    description: z.string().nullable()
});

export const ListReposOutputSchema = z.array(RepoSchema);

export type ListReposInput = z.infer<typeof ListReposInputSchema>;
