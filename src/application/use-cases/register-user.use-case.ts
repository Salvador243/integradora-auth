import { Injectable } from "@nestjs/common";
import { User } from "../../domain/entities/user.entity";
import { UserRepository } from "../../domain/repositories/user.repository";
import { HashService } from "../services/hash.service";

export interface RegisterUserRequest {
	name: string;
	lastname: string;
	email: string;
	password: string;
	status: boolean;
}

export interface RegisterUserResponse {
	id: string;
	name: string;
	lastname: string;
	email: string;
	rol: number;
	status: boolean;
	createdAt: Date;
}

@Injectable()
export class RegisterUserUseCase {
	constructor(
		private readonly userRepository: UserRepository,
		private readonly hashService: HashService,
	) {}

	async execute(request: RegisterUserRequest): Promise<RegisterUserResponse> {
		// Verificar si el usuario ya existe
		const existingUser = await this.userRepository.findByEmail(request.email);
		if (existingUser) {
			throw new Error("El email ya está registrado");
		}

		// Validar email
		if (!this.isValidEmail(request.email)) {
			throw new Error("El formato del email no es válido");
		}

		// Validar contraseña
		if (request.password.length < 6) {
			throw new Error("La contraseña debe tener al menos 6 caracteres");
		}

		// Hash de la contraseña
		const hashedPassword = await this.hashService.hash(request.password);

		// Crear y guardar usuario
		const user = User.create(
			request.name,
			request.lastname,
			request.email,
			hashedPassword,
			request.status,
		);

		const savedUser = await this.userRepository.save(user);

		return {
			id: savedUser.id,
			name: savedUser.name,
			lastname: savedUser.lastname,
			email: savedUser.email,
			rol: savedUser.rol,
			status: savedUser.status,
			createdAt: savedUser.createdAt,
		};
	}

	private isValidEmail(email: string): boolean {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return emailRegex.test(email);
	}
}
