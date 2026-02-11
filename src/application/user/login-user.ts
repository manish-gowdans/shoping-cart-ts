import { IUserRepository } from "../../domain/user/user.repository.interface";
import { IPasswordHasher } from "../shared/password-hasher.interface";
import { ITokenGenerator } from "../shared/token-generator.interface";
import { LoginUserDto } from "./dtos/login-user.dto";

export interface LoginOutput
{
    token: string;
    user:
    {
        id: string;
        email: string;
        fullName: string;
    }
}

export class LoginUser
{
    constructor(
        private readonly userRepository: IUserRepository,
        private readonly passwordHasher: IPasswordHasher,
        private readonly tokenGenerator: ITokenGenerator

    ){}

    public async execute(dto: LoginUserDto) : Promise<LoginOutput>
    {
        const user = await this.userRepository.findByEmail(dto.email);

        if(!user)
        {
            throw new Error('User not found');
        }

        const isPasswordValid = this.passwordHasher.compare(dto.password, user.passwordHash);
        
        if(!isPasswordValid)
        {
            throw new Error('Invalid email or password');
        }

        const token = await this.tokenGenerator.generate({
            id: user._id,
            email: user.email
        });

        return {
            token: token,
            user:{
                id: user._id,
                email: user.email,
                fullName: user.fullName
            }
        };
    }
}