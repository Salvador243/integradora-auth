import {
	IsEmail,
	IsString,
	MinLength,
	IsBoolean,
	IsOptional,
} from "class-validator";

export class RegisterDto {
	@IsString()
	@MinLength(2, { message: "El name debe tener al menos 2 caracteres" })
	name: string;

	@IsString()
	@MinLength(2, { message: "El lastname debe tener al menos 2 caracteres" })
	lastname: string;

	@IsEmail({}, { message: "El email debe tener un formato válido" })
	email: string;

	@IsString()
	@MinLength(6, { message: "La contraseña debe tener al menos 6 caracteres" })
	password: string;

	@IsBoolean()
	@IsOptional()
	status: boolean = true;
}
