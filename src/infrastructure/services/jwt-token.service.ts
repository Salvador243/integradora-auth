import { Injectable } from "@nestjs/common";
import * as jwt from "jsonwebtoken";
import {
	TokenService,
	TokenPayload,
} from "../../application/services/token.service";

@Injectable()
export class JwtTokenService implements TokenService {
	private readonly secret =
		process.env.JWT_SECRET || "tu-clave-secreta-super-segura";
	private readonly expiresIn = "24h";

	generateAccessToken(payload: TokenPayload) {
		return jwt.sign(payload, this.secret, { expiresIn: this.expiresIn });
	}

	verifyToken(token: string): TokenPayload {
		try {
			return jwt.verify(token, this.secret) as TokenPayload;
		} catch (_) {
			throw new Error("Token inválido");
		}
	}
}
