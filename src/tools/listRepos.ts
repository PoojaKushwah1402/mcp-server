import {ListReposInputSchema} from "../schemas/listRepos.schema";

import {fetchRepositories} from "../github/githubClient";

export async function listRepositories(input: unknown) {
    // 1️⃣ Validate input (MCP contract)
    const parsed = ListReposInputSchema.parse(input);

    // 2️⃣ Call GitHub (internal detail)
    const repos = await fetchRepositories(parsed.owner);

    // 3️⃣ Shape safe MCP output
    return repos.map((repo: any) => ({
        name: repo.name,
        private: repo.private,
        url: repo.html_url,
        description: repo.description
    }));
}
