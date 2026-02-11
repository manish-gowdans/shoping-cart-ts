"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const tsyringe_1 = require("tsyringe");
const register_user_1 = require("../../application/user/register-user");
class AuthController {
    //Handle User registration
    async register(req, res) {
        try {
            const registerUser = tsyringe_1.container.resolve(register_user_1.RegisterUser);
            const dto = req.body;
            const user = await registerUser.execute(dto);
            return res.status(201).json({
                id: user._id,
                email: user.email,
                fullName: user.fullName
            });
        }
        catch (error) {
            return res.status(400).json({
                message: error.message || "Unexpected error occured",
            });
        }
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=auth.controller.js.map