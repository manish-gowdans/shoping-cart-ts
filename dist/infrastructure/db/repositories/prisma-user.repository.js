"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaUserRepository = void 0;
const user_entity_1 = require("../../../domain/user/user.entity");
const prisma_service_1 = require("../prisma.service");
class PrismaUserRepository {
    // Helper to convert Prisma model to Domain entity
    toDomainEntity(prismaUser) {
        return user_entity_1.UserEntity.create({
            email: prismaUser.email,
            passwordHash: prismaUser.passwordHash,
            firstName: prismaUser.firstName,
            lastName: prismaUser.lastName,
            createdAt: prismaUser.createdAt,
            updatedAt: prismaUser.updatedAt,
        }, prismaUser.id);
    }
    async findByEmail(email) {
        const prismaUser = await prisma_service_1.prisma.user.findUnique({
            where: { email },
        });
        if (!prismaUser)
            return null;
        return this.toDomainEntity(prismaUser);
    }
    async findById(id) {
        const user = await prisma_service_1.prisma.user.findUnique({
            where: { id },
        });
        if (!user)
            return null;
        return this.toDomainEntity(user);
    }
    async save(user) {
        await prisma_service_1.prisma.user.upsert({
            where: { id: user._id },
            update: {
                email: user.props.email,
                firstName: user.props.firstName ?? null,
                lastName: user.props.lastName ?? null,
                passwordHash: user.passwordHash,
                updatedAt: new Date()
            },
            create: {
                id: user._id,
                email: user.props.email,
                passwordHash: user.props.passwordHash,
                firstName: user.props.firstName ?? null,
                lastName: user.props.lastName ?? null,
                createdAt: user.props.createdAt ?? new Date(),
                updatedAt: user.props.updatedAt ?? new Date(),
            }
        });
    }
    async deleteById(id) {
        await prisma_service_1.prisma.user.delete({
            where: { id }
        });
    }
}
exports.PrismaUserRepository = PrismaUserRepository;
//# sourceMappingURL=prisma-user.repository.js.map