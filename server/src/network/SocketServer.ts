import type { Server as HttpServer } from "node:http";
import { Server } from "socket.io";
import { MatchService } from "../services/MatchService";
import { playerInputSchema } from "../validation/packetSchemas";

export class SocketServer {
  private readonly io: Server;

  public constructor(httpServer: HttpServer, private readonly matchService: MatchService, tickRateHz: number) {
    this.io = new Server(httpServer, { cors: { origin: "*" } });

    this.io.on("connection", (socket) => {
      this.matchService.upsertPlayer(socket.id);

      socket.on("player:input", (payload: unknown) => {
        const parsed = playerInputSchema.safeParse(payload);
        if (!parsed.success) {
          socket.emit("server:error", { message: "Invalid input packet" });
          return;
        }

        this.matchService.applyInput(socket.id, parsed.data);
      });

      socket.on("disconnect", () => {
        this.matchService.removePlayer(socket.id);
      });
    });

    const intervalMs = 1000 / tickRateHz;
    setInterval(() => {
      this.io.emit("server:snapshot", this.matchService.snapshot());
    }, intervalMs);
  }
}
