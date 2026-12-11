import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import queryHandler from "./api/query.ts";
import contactHandler from "./api/contact.ts";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(express.static(path.join(process.cwd(), "public")));

app.post("/api/query", async (req, res) => {
  await queryHandler(req, res);
});

app.post("/api/contact", async (req, res) => {
  await contactHandler(req, res);
});

async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Portfolio server running at http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Fatal startup error in portfolio server:", err);
  process.exit(1);
});
