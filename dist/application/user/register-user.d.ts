import { UserEntity } from "../../domain/user/user.entity";
import { IUserRepository } from "../../domain/user/user.repository.interface";
import { IPasswordHasher } from "../shared/password-hasher.interface";
import { RegisterUserDto } from "./dtos/register-user.dto";
export declare class RegisterUser {
    private readonly userRepository;
    private readonly passwordHasher;
    constructor(userRepository: IUserRepository, passwordHasher: IPasswordHasher);
    execute(dto: RegisterUserDto): Promise<UserEntity>;
}
//# sourceMappingURL=register-user.d.ts.map