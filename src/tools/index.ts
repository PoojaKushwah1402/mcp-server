import {listRepositories} from "./listRepos";

type ToolHandler = (input: unknown) => Promise<unknown>;

const tools: Record<string, ToolHandler> = {
    list_repositories: listRepositories
};

export function listTools() {
    return Object.keys(tools).map((name) => ({
        name,
        description: name.replaceAll("_", " ")
    }));
}

export async function executeTool(toolName: string, input: unknown) {
    const tool = tools[toolName];
    if (!tool) throw new Error(`Unknown tool: ${toolName}`);
    return tool(input);
}
