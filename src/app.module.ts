import { Module } from "@nestjs/common";

import { ConfigModule } from "@nestjs/config";
import { AppController } from "./app.controller";
import { RegisterUserUseCase } from "./application/use-cases/register-user.use-case";
import { LoginUserUseCase } from "./application/use-cases/login-user.use-case";
import { BcryptHashService } from "./infrastructure/services/bcrypt-hash.service";
import { JwtTokenService } from "./infrastructure/services/jwt-token.service";
import { MySqlUserRepository } from "./infrastructure/repositories/mysql-user.repository";
import { UserRepository } from "./domain/repositories/user.repository";
import { HashService } from "./application/services/hash.service";
import { TokenService } from "./application/services/token.service";
import { DatabaseModule } from "./infrastructure/database/database.module";

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: ".env",
		}),
		DatabaseModule,
	],
	controllers: [AppController],
	providers: [
		RegisterUserUseCase,
		LoginUserUseCase,
		{
			provide: HashService,
			useClass: BcryptHashService,
		},
		{
			provide: TokenService,
			useClass: JwtTokenService,
		},
		{
			provide: UserRepository,
			useClass: MySqlUserRepository,
		},
	],
})
export class AppModule {}
