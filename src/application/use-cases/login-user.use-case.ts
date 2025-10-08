import { Injectable } from "@nestjs/common";
import { UserRepository } from "../../domain/repositories/user.repository";
import { HashService } from "../services/hash.service";
import { TokenService } from "../services/token.service";

export interface LoginUserRequest {
	email: string;
	password: string;
}

export interface LoginUserResponse {
	accessToken: string;
	user: {
		id: string;
		name: string;
		lastname: string;
		email: string;
		rol: number;
		status: boolean;
	};
}

@Injectable()
export class LoginUserUseCase {
	constructor(
		private readonly userRepository: UserRepository,
		private readonly hashService: HashService,
		private readonly tokenService: TokenService,
	) {}

	async execute(request: LoginUserRequest): Promise<LoginUserResponse> {
		// Buscar usuario
		const user = await this.userRepository.findByEmail(request.email);
		if (!user) {
			throw new Error("Datos incorrectos");
		}

		// Verificar si el usuario está activo
		if (!user.status) {
			throw new Error("Usuario inactivo");
		}

		// Verificar contraseña
		const isValidPassword = await this.hashService.compare(
			request.password,
			user.password,
		);
		if (!isValidPassword) {
			throw new Error("Datos incorrectos");
		}

		// Generar token
		const accessToken = await this.tokenService.generateAccessToken({
			userId: user.id,
			email: user.email,
			name: user.name,
			lastname: user.lastname,
			rol: user.rol,
		});

		return {
			accessToken,
			user: {
				id: user.id,
				name: user.name,
				lastname: user.lastname,
				email: user.email,
				rol: user.rol,
				status: user.status,
			},
		};
	}
}
