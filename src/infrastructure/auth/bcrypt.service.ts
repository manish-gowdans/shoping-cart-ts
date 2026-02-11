import { IPasswordHasher } from "../../application/shared/password-hasher.interface";
import * as bcrypt from 'bcrypt';

export class BcryptPassworsHasher implements IPasswordHasher
{
    private readonly slatRounds = 10;

    hash(password: string): Promise<string> 
    {
        return bcrypt.hash(password, this.slatRounds);
    }
    
    compare(password: string, hash: string): Promise<boolean> {
        return bcrypt.compare(password, hash);
    }
}