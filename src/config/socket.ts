// socket.ts
import { Server } from "socket.io";
import { Server as HTTPServer } from "http";
import { TerminalManager } from "./pty";
import { fetchDir } from "./fs";
import path from "path";
import { createProjectPaths } from "./projectPaths";

const terminalManager = new TerminalManager();

export const initSocket = (httpServer: HTTPServer) => {
    const io = new Server(httpServer, {
        cors: { origin: "*", methods: ["GET", "POST"] },
    });

    io.on("connection", async(socket) => {
        const replId = socket.handshake.query.roomId as string;
        console.log("New user connected " + socket.id);

        if (!replId) {
            socket.disconnect();
            return;
        }
		const paths =  createProjectPaths(replId.toString())
		
		socket.emit("loaded", {
            rootContent: await fetchDir(paths.projectDir, "")
        });

        socket.on("disconnect", () => {
            console.log("user disconnected");
            // ← Detach socket from terminal, but keep terminal alive
            terminalManager.detachSocket(replId);
        });

        socket.on("requestTerminal", async () => {
            const session = terminalManager.getSession(replId);

            if (session) {
                // ← Re-wire the onData callback to the NEW socket
                terminalManager.attachSocket(replId, (data) => {
                    socket.emit("terminal", {
                        data: Buffer.from(data, "utf-8"),
                    });
                });

                // Replay buffer so user sees previous output
                if (session.buffer) {
                    socket.emit("terminal", {
                        data: Buffer.from(session.buffer, "utf-8"),
                    });
                }
            } else {
                // ← Fresh session
                terminalManager.createPty(replId, replId, (data) => {
                    socket.emit("terminal", {
                        data: Buffer.from(data, "utf-8"),
                    });
                });
            }
        });

        socket.on("terminalData", async ({ data }: { data: string }) => {
            terminalManager.write(replId, data);
        });
    });
};