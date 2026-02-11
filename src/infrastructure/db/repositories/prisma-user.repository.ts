import { UserEntity } from "../../../domain/user/user.entity";
import { IUserRepository } from "../../../domain/user/user.repository.interface";
import { prisma } from "../prisma.service";

export class PrismaUserRepository implements IUserRepository {

    // Helper to convert Prisma model to Domain entity
    private toDomainEntity(prismaUser: any): UserEntity {
        return UserEntity.create(
            {
                email: prismaUser.email,
                passwordHash: prismaUser.passwordHash,
                firstName: prismaUser.firstName,
                lastName: prismaUser.lastName,
                createdAt: prismaUser.createdAt,
                updatedAt: prismaUser.updatedAt,
            },
            prismaUser.id
        );
    }

    async findByEmail(email: string): Promise<UserEntity | null> {
        const prismaUser = await prisma.user.findUnique(
            {
                where: { email },
            }
        );

        if (!prismaUser) return null;

        return this.toDomainEntity(prismaUser);
    }

    async findById(id: string): Promise<UserEntity | null> {
        const user = await prisma.user.findUnique(
            {
                where: { id },
            }
        );

        if (!user) return null;

        return this.toDomainEntity(user);
    }

    async save(user: UserEntity): Promise<void> {
        await prisma.user.upsert(
            {
                where: { id: user._id },
                update: {
                    email: user.props.email,
                    firstName: user.props.firstName ?? null,
                    lastName: user.props.lastName ?? null,
                    passwordHash: user.passwordHash,
                    updatedAt: new Date()
                },
                create:
                {
                    id: user._id,
                    email: user.props.email,
                    passwordHash: user.props.passwordHash,
                    firstName: user.props.firstName ?? null,
                    lastName: user.props.lastName ?? null,
                    createdAt: user.props.createdAt ?? new Date(),
                    updatedAt: user.props.updatedAt ?? new Date(),
                }
            }
        );
    }

    async deleteById(id: string): Promise<void> {
        await prisma.user.delete(
            {
                where: {id}
            }
        )
    }


}