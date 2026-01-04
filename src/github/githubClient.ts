import axios from "axios";

const githubClient = axios.create({
    baseURL: "https://api.github.com",
    headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        Accept: "application/vnd.github+json"
    }
});

export async function fetchRepositories(owner: string) {
    const response = await githubClient.get(`/users/${owner}/repos`, {
        params: {
            per_page: 50,
            sort: "updated"
        }
    });

    return response.data;
}
