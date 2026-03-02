import { createServer } from "http";
import app from "./app";
import { initSocket } from "./config/socket";
import { prisma } from "./lib/prisma";

const port = 3000;

async function startServer() {
  try {
    // Force database connection
    await prisma.$connect();
    console.log("✅ Database connected");

    const httpServer = createServer(app);

    initSocket(httpServer);

    httpServer.listen(port, () => {
      console.log(`🚀 Ready on http://localhost:${port}`);
    });

  } catch (error) {
    console.error("❌ Database connection failed:", error);
    process.exit(1);
  }
}

startServer();