"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var project_routes_1 = __importDefault(require("./project.routes"));
var user_routes_1 = __importDefault(require("./user.routes"));
var router = (0, express_1.Router)();
router.use("/project", project_routes_1.default);
router.use("/user", user_routes_1.default);
exports.default = router;
