import { UserEntity } from "./user.entity";
export interface IUserRepository {
    findByEmail(email: string): Promise<UserEntity | null>;
    findById(id: string): Promise<UserEntity | null>;
    save(user: UserEntity): Promise<void>;
    deleteById(id: string): Promise<void>;
}
//# sourceMappingURL=user.repository.interface.d.ts.map