import {
	Controller,
	Post,
	Body,
	HttpCode,
	HttpStatus,
	UseFilters,
	ValidationPipe,
	UsePipes,
	Get,
} from "@nestjs/common";
import { RegisterUserUseCase } from "./application/use-cases/register-user.use-case";
import { LoginUserUseCase } from "./application/use-cases/login-user.use-case";
import { RegisterDto } from "./presentation/dtos/register.dto";
import { LoginDto } from "./presentation/dtos/login.dto";
import { HttpExceptionFilter } from "./shared/filters/http-exception.filter";

@Controller("auth")
@UseFilters(HttpExceptionFilter)
export class AppController {
	constructor(
		private readonly registerUserUseCase: RegisterUserUseCase,
		private readonly loginUserUseCase: LoginUserUseCase,
	) {}
	
	@Get()
	async getHello(): Promise<string> {
		return "Hello World!";
	}

	@Post("register")
	@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
	async register(@Body() registerDto: RegisterDto) {
		const result = await this.registerUserUseCase.execute(registerDto);
		return {
			success: true,
			message: "Usuario registrado exitosamente",
			data: result,
		};
	}

	@Post("login")
	@HttpCode(HttpStatus.OK)
	@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
	async login(@Body() loginDto: LoginDto) {
		const result = await this.loginUserUseCase.execute(loginDto);
		return {
			success: true,
			message: "Login exitoso",
			data: result,
		};
	}
}
