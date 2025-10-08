import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { UserEntity } from "./entities/user.entity";

@Module({
	imports: [
		TypeOrmModule.forRootAsync({
			imports: [ConfigModule],
			useFactory: (configService: ConfigService) => ({
				type: "mysql",
				host: configService.get<string>("DB_HOST", "localhost"),
				port: configService.get<number>("DB_PORT", 3306),
				username: configService.get<string>("DB_USERNAME", "root"),
				password: configService.get<string>("DB_PASSWORD", ""),
				database: configService.get<string>("DB_DATABASE", "auth_db"),
				entities: [UserEntity],
				synchronize: configService.get<string>("NODE_ENV") !== "production",
				logging: configService.get<string>("NODE_ENV") === "development",
			}),
			inject: [ConfigService],
		}),
		TypeOrmModule.forFeature([UserEntity]),
	],
	exports: [TypeOrmModule],
})
export class DatabaseModule {}
