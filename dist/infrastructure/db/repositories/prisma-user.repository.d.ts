import { UserEntity } from "../../../domain/user/user.entity";
import { IUserRepository } from "../../../domain/user/user.repository.interface";
export declare class PrismaUserRepository implements IUserRepository {
    private toDomainEntity;
    findByEmail(email: string): Promise<UserEntity | null>;
    findById(id: string): Promise<UserEntity | null>;
    save(user: UserEntity): Promise<void>;
    deleteById(id: string): Promise<void>;
}
//# sourceMappingURL=prisma-user.repository.d.ts.map