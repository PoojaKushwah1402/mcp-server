import express, {Request, Response} from "express";
import {listTools, executeTool} from "./tools";

const app = express();
app.use(express.json());

app.get("/mcp/tools", (_req: Request, res: Response) => {
    res.json(listTools());
});

app.post("/mcp/execute", async (req: Request, res: Response) => {
    try {
        console.log(req.body);
        const {tool, input} = req.body as {tool: string; input: unknown};
        const result = await executeTool(tool, input);
        res.json({success: true, result});
    } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        res.status(400).json({success: false, error: message});
    }
});

export default app;
