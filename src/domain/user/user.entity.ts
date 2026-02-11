import { Entity } from "../shared/entity.base";

export interface UserProps
{
    email: string;
    firstName: string;
    lastName?: string;
    fullName?: string;
    passwordHash: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export class UserEntity extends Entity<UserProps>
{
    protected constructor(props: UserProps, id?: string)
    {
        super(props, id);
    }

    public static create(props: UserProps, id?: string): UserEntity
    {
        if(!props.email)
        {
            throw new Error("email is required");
        }

        if(!props.passwordHash)
        {
            throw new Error("password is required");
        }

        return new UserEntity
        ({
            ...props,
            createdAt: props.createdAt ?? new Date(),
            updatedAt: props.updatedAt ?? new Date()
        })
    }

  // --- Business Logic Methods ---
  
  // "Getter" for the email

    get email(): string{
        return this.props.email;
    }

    get passwordHash(): string{
        return this.props.passwordHash;
    }

    get fullName(): string{
        return `${this.props.firstName} ${this.props.lastName}`.trim();
    }

    //logic to update the password
    public updatePassword(newPasswordHash: string): void{
        this.props.passwordHash = newPasswordHash,
        this.props.updatedAt = new Date();
    }
}