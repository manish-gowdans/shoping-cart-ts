import { inject, injectable } from "tsyringe";
import { UserEntity } from "../../domain/user/user.entity";
import { IUserRepository } from "../../domain/user/user.repository.interface";
import { IPasswordHasher } from "../shared/password-hasher.interface";
import { RegisterUserDto } from "./dtos/register-user.dto";

@injectable()
export class RegisterUser   
{
    constructor(
        @inject('IUserRepository')
        private readonly userRepository: IUserRepository,

        @inject('IPasswordHasher')
        private readonly passwordHasher: IPasswordHasher
    ) {}

    public async execute(dto: RegisterUserDto): Promise<UserEntity>
    {
        const existingUser = await this.userRepository.findByEmail(dto.email);

        if(existingUser)
        {
            throw new Error('User with this email already exists.');
        }

        const passwordHash = await this.passwordHasher.hash(dto.passwordHash);

        const user = UserEntity.create(
            {
                email: dto.email,
                passwordHash: passwordHash,
                firstName: dto.firstName,
                lastName: dto.lastName || ""
            }
        );

        await this.userRepository.save(user);

        return user;
    }
}