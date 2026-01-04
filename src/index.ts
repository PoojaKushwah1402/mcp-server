import "dotenv/config";
import app from "./server";

const port = Number(process.env.PORT ?? 3000);

app.listen(port, () => {
    console.log(`GitHub MCP Server running on http://localhost:${port}`);
});
