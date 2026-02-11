import 'reflect-metadata';
import { container } from 'tsyringe';
import { IUserRepository } from '../domain/user/user.repository.interface';
import { PrismaUserRepository } from '../infrastructure/db/repositories/prisma-user.repository';
import { IPasswordHasher } from '../application/shared/password-hasher.interface';
import { BcryptPassworsHasher } from '../infrastructure/auth/bcrypt.service';
import { ITokenGenerator } from '../application/shared/token-generator.interface';
import { JWTTokenGenerator } from '../infrastructure/auth/jwt.service';

// --- Register all dependencies ---

// This tells the container:
// "When someone asks for 'IUserRepository', give them an instance of 'PrismaUserRepository'"
container.registerSingleton<IUserRepository>(
    'IUserRepository',
    PrismaUserRepository
)

// "When someone asks for 'IPasswordHasher', give them 'BcryptPasswordHasher'"

container.registerSingleton<IPasswordHasher>(
    'IPasswordHasher',
    BcryptPassworsHasher
)

container.registerSingleton<ITokenGenerator>(
    'ITokenGenerator',
    JWTTokenGenerator
)
export default container;