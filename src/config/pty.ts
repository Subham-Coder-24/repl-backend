// pty.ts
//@ts-ignore
import { fork, IPty } from "node-pty";
import path from "path";
import { createProjectPaths } from "./projectPaths";

const SHELL = "bash";
const MAX_BUFFER_SIZE = 10000; // ← Prevent infinite buffer growth

export class TerminalManager {
    private sessions: {
        [id: string]: {
            terminal: IPty;
            replId: string;
            buffer: string;
            onData: ((data: string) => void) | null; // ← Track current callback
        };
    } = {};

    constructor() {
        this.sessions = {};
        console.log("New TerminalManager instance created");
    }

    createPty(id: string, replId: string, onData: (data: string) => void) {
        if (this.sessions[id]) {
            return this.sessions[id].terminal;
        }

        const paths = createProjectPaths(replId);

        let term = fork(SHELL, [], {
            name: "xterm",
            cols: 100,
            cwd: path.join(paths.projectDir),
        });

        this.sessions[id] = {
            terminal: term,
            replId,
            buffer: "",
            onData, // ← Store callback reference
        };

        term.on("data", (data: string) => {
            const session = this.sessions[id];
            if (!session) return;

            // ← Cap buffer size to prevent memory leak
            session.buffer += data;
            if (session.buffer.length > MAX_BUFFER_SIZE) {
                session.buffer = session.buffer.slice(-MAX_BUFFER_SIZE);
            }

            // ← Call current callback (may be updated on reconnect)
            session.onData?.(data);
        });

        term.on("exit", () => {
            delete this.sessions[id];
        });

        return term;
    }

    // ← New method: re-wire callback to new socket without killing terminal
    attachSocket(id: string, onData: (data: string) => void) {
        const session = this.sessions[id];
        if (session) {
            session.onData = onData;
        }
    }

    // ← New method: detach socket on disconnect (don't kill terminal)
    detachSocket(id: string) {
        const session = this.sessions[id];
        if (session) {
            session.onData = null;
        }
    }

    write(terminalId: string, data: string) {
        this.sessions[terminalId]?.terminal.write(data);
    }

    clear(terminalId: string) {
        const session = this.sessions[terminalId];
        if (!session) {
            console.warn("Terminal not found:", terminalId);
            return;
        }
        session.terminal.kill();
        delete this.sessions[terminalId];
    }

    getSession(id: string) {
        return this.sessions[id];
    }
}