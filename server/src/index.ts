import cors from "cors";
import express from "express";
import { createServer } from "node:http";
import { serverConfig } from "./config/env";
import { SocketServer } from "./network/SocketServer";
import { MatchService } from "./services/MatchService";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok", tickRateHz: serverConfig.tickRateHz });
});

const httpServer = createServer(app);
new SocketServer(httpServer, new MatchService(serverConfig.tickRateHz), serverConfig.tickRateHz);

httpServer.listen(serverConfig.port, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on port ${serverConfig.port}`);
});
