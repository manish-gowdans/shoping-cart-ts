export interface RegisterUserDto
{
    email: string;
    passwordHash: string;
    firstName: string;
    lastName?: string;
}