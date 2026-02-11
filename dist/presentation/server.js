"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
require("./container");
const auth_controller_1 = require("./controllers/auth.controller");
const app = (0, express_1.default)();
exports.app = app;
// Middlewares
app.use(express_1.default.json());
app.use((0, cors_1.default)());
//Controllers
const authController = new auth_controller_1.AuthController();
// API Routes
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'System is live'
    });
});
app.post('/auth/register', authController.register);
//# sourceMappingURL=server.js.map