"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = void 0;
var client_1 = require("@prisma/client");
var adapter_pg_1 = require("@prisma/adapter-pg");
var connectionString = process.env.DATABASE_URL;
var adapter = new adapter_pg_1.PrismaPg({ connectionString: connectionString });
exports.prisma = new client_1.PrismaClient({
    adapter: adapter,
});
