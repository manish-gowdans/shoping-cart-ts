import { ITokenGenerator } from "../../application/shared/token-generator.interface";
export declare class JWTTokenGenerator implements ITokenGenerator {
    private readonly secret;
    private readonly expiresIn;
    generate(payload: {
        id: string;
        email: string;
    }): Promise<string>;
}
//# sourceMappingURL=jwt.service.d.ts.map