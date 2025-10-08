import { Injectable } from "@nestjs/common";
import * as bcrypt from "bcrypt";
import { HashService } from "../../application/services/hash.service";

@Injectable()
export class BcryptHashService implements HashService {
	private readonly saltRounds = 12;

	async hash(password: string): Promise<string> {
		return bcrypt.hash(password, this.saltRounds);
	}

	async compare(password: string, hashedPassword: string): Promise<boolean> {
		return bcrypt.compare(password, hashedPassword);
	}
}
