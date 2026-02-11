"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginUser = void 0;
class LoginUser {
    userRepository;
    passwordHasher;
    tokenGenerator;
    constructor(userRepository, passwordHasher, tokenGenerator) {
        this.userRepository = userRepository;
        this.passwordHasher = passwordHasher;
        this.tokenGenerator = tokenGenerator;
    }
    async execute(dto) {
        const user = await this.userRepository.findByEmail(dto.email);
        if (!user) {
            throw new Error('User not found');
        }
        const isPasswordValid = this.passwordHasher.compare(dto.password, user.passwordHash);
        if (!isPasswordValid) {
            throw new Error('Invalid email or password');
        }
        const token = await this.tokenGenerator.generate({
            id: user._id,
            email: user.email
        });
        return {
            token: token,
            user: {
                id: user._id,
                email: user.email,
                fullName: user.fullName
            }
        };
    }
}
exports.LoginUser = LoginUser;
//# sourceMappingURL=login-user.js.map