export interface TokenPayload {
	userId: string;
	email: string;
	name: string;
	lastname: string;
	rol: number;
}

export abstract class TokenService {
	abstract generateAccessToken(payload: TokenPayload): string;
	abstract verifyToken(token: string): TokenPayload;
}
