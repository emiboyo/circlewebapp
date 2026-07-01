import { SubscribeMessage, WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Server } from "socket.io";

@WebSocketGateway({ cors: { origin: process.env.WEB_ORIGIN ?? "http://localhost:3000" } })
export class ChatGateway {
  @WebSocketServer()
  server: Server;

  @SubscribeMessage("conversation:join")
  join(client: { join: (room: string) => void }, conversationId: string) {
    client.join(conversationId);
  }

  emitMessage(conversationId: string, message: unknown) {
    this.server?.to(conversationId).emit("message:new", message);
  }
}
