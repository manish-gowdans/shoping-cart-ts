import { IPasswordHasher } from "../../application/shared/password-hasher.interface";
export declare class BcryptPassworsHasher implements IPasswordHasher {
    private readonly slatRounds;
    hash(password: string): Promise<string>;
    compare(password: string, hash: string): Promise<boolean>;
}
//# sourceMappingURL=bcrypt.service.d.ts.map