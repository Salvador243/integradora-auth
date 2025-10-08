import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "../../domain/entities/user.entity";
import { UserRepository } from "../../domain/repositories/user.repository";
import { UserEntity } from "../database/entities/user.entity";

@Injectable()
export class MySqlUserRepository implements UserRepository {
	constructor(
		@InjectRepository(UserEntity)
		private readonly userRepository: Repository<UserEntity>,
	) {}

	async findByEmail(email: string): Promise<User | null> {
		const userEntity = await this.userRepository.findOne({
			where: { email },
		});

		return userEntity ? this.toDomain(userEntity) : null;
	}

	async findById(id: string): Promise<User | null> {
		const userEntity = await this.userRepository.findOne({
			where: { id },
		});

		return userEntity ? this.toDomain(userEntity) : null;
	}

	async save(user: User): Promise<User> {
		const userEntity = this.toEntity(user);
		const savedEntity = await this.userRepository.save(userEntity);
		return this.toDomain(savedEntity);
	}

	async delete(id: string): Promise<void> {
		await this.userRepository.delete(id);
	}

	async findAll(): Promise<User[]> {
		const userEntities = await this.userRepository.find();
		return userEntities.map((entity) => this.toDomain(entity));
	}

	private toDomain(entity: UserEntity): User {
		return new User(
			entity.id,
			entity.name,
			entity.lastname,
			entity.email,
			entity.password,
			entity.rol,
			entity.status,
			entity.createdAt,
			entity.updatedAt,
		);
	}

	private toEntity(user: User): UserEntity {
		const entity = new UserEntity();
		entity.id = user.id;
		entity.name = user.name;
		entity.lastname = user.lastname;
		entity.email = user.email;
		entity.password = user.password;
		entity.rol = user.rol;
		entity.status = user.status;
		entity.createdAt = user.createdAt;
		entity.updatedAt = user.updatedAt;
		return entity;
	}
}
