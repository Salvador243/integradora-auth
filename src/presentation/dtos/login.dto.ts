import { IsEmail, IsString } from "class-validator";

export class LoginDto {
	@IsEmail({}, { message: "El email debe tener un formato válido" })
	email: string;

	@IsString({ message: "La contraseña es requerida" })
	password: string;
}
