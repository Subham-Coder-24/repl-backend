"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var routes_1 = __importDefault(require("./routes"));
var app = (0, express_1.default)();
app.use(express_1.default.json());
app.use(express_1.default.static("public"));
app.get("/api", function (_, res) {
    res.json({ message: "server is healthy" });
});
app.use("/api", routes_1.default);
exports.default = app;
