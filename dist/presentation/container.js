"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const tsyringe_1 = require("tsyringe");
const prisma_user_repository_1 = require("../infrastructure/db/repositories/prisma-user.repository");
const bcrypt_service_1 = require("../infrastructure/auth/bcrypt.service");
const jwt_service_1 = require("../infrastructure/auth/jwt.service");
// --- Register all dependencies ---
// This tells the container:
// "When someone asks for 'IUserRepository', give them an instance of 'PrismaUserRepository'"
tsyringe_1.container.registerSingleton('IUserRepository', prisma_user_repository_1.PrismaUserRepository);
// "When someone asks for 'IPasswordHasher', give them 'BcryptPasswordHasher'"
tsyringe_1.container.registerSingleton('IPasswordHasher', bcrypt_service_1.BcryptPassworsHasher);
tsyringe_1.container.registerSingleton('ITokenGenerator', jwt_service_1.JWTTokenGenerator);
exports.default = tsyringe_1.container;
//# sourceMappingURL=container.js.map