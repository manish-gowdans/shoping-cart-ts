import { Entity } from "../shared/entity.base";
export interface UserProps {
    email: string;
    firstName: string;
    lastName?: string;
    fullName?: string;
    passwordHash: string;
    createdAt?: Date;
    updatedAt?: Date;
}
export declare class UserEntity extends Entity<UserProps> {
    protected constructor(props: UserProps, id?: string);
    static create(props: UserProps, id?: string): UserEntity;
    get email(): string;
    get passwordHash(): string;
    get fullName(): string;
    updatePassword(newPasswordHash: string): void;
}
//# sourceMappingURL=user.entity.d.ts.map