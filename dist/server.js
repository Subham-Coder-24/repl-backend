"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var http_1 = require("http");
var app_1 = __importDefault(require("./app"));
var socket_1 = require("./config/socket");
var port = 3000;
var httpServer = (0, http_1.createServer)(app_1.default);
(0, socket_1.initSocket)(httpServer);
httpServer.listen(port, function () {
    console.log("\uD83D\uDE80 Ready on http://localhost:".concat(port));
});
