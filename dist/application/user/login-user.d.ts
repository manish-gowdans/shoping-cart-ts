import { IUserRepository } from "../../domain/user/user.repository.interface";
import { IPasswordHasher } from "../shared/password-hasher.interface";
import { ITokenGenerator } from "../shared/token-generator.interface";
import { LoginUserDto } from "./dtos/login-user.dto";
export interface LoginOutput {
    token: string;
    user: {
        id: string;
        email: string;
        fullName: string;
    };
}
export declare class LoginUser {
    private readonly userRepository;
    private readonly passwordHasher;
    private readonly tokenGenerator;
    constructor(userRepository: IUserRepository, passwordHasher: IPasswordHasher, tokenGenerator: ITokenGenerator);
    execute(dto: LoginUserDto): Promise<LoginOutput>;
}
//# sourceMappingURL=login-user.d.ts.map