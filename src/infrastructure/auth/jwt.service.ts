import { ITokenGenerator } from "../../application/shared/token-generator.interface";
import * as jwt from 'jsonwebtoken';

export class JWTTokenGenerator implements ITokenGenerator
{
    private readonly secret = process.env.JWT_SECRET || 'secret-key';
    private readonly expiresIn = '1d';

    generate(payload: { id: string; email: string; }): Promise<string> {
        return new Promise((resolve, reject) =>
        {
            jwt.sign(payload, this.secret, {expiresIn: this.expiresIn},
                (err, token) =>
                {
                    if(err || !token)
                    {
                        return reject(err);
                    }

                    resolve(token);
                },
            );
        });
    } 
}