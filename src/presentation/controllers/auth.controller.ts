import { Request, Response } from 'express';
import { container } from "tsyringe";
import { RegisterUser } from "../../application/user/register-user";
import { RegisterUserDto } from "../../application/user/dtos/register-user.dto";

export class AuthController
{
    //Handle User registration
    public async register(req: Request, res: Response): Promise<Response>
    {
        try{
            const registerUser = container.resolve(RegisterUser);

            const dto: RegisterUserDto = req.body;

            const user = await registerUser.execute(dto);

            return res.status(201).json(
                {
                    id: user._id,
                    email: user.email,
                    fullName: user.fullName
                }
            )
        }
        catch(error: any)
        {
            return res.status(400).json(
                {
                    message: error.message || "Unexpected error occured",
                }
            )
        }
    }
}