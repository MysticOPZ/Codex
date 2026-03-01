import { io, Socket } from "socket.io-client";
import { gameClientConfig } from "../config/gameConfig";

export class NetworkManager {
  private readonly socket: Socket;

  public constructor() {
    this.socket = io(gameClientConfig.serverUrl, { transports: ["websocket"] });
  }

  public emitInput(input: unknown): void {
    this.socket.emit("player:input", input);
  }

  public onServerSnapshot(handler: (snapshot: unknown) => void): void {
    this.socket.on("server:snapshot", handler);
  }
}
