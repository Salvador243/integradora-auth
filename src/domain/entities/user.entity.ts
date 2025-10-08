export class User {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly lastname: string,
    public readonly email: string,
    public readonly password: string,
    public readonly rol: number = 1,
    public readonly status: boolean = true,
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt: Date = new Date(),
  ) {}

  static create(
    name: string,
    lastname: string,
    email: string,
    password: string,
    status: boolean = true,
  ): User {
    return new User(
      crypto.randomUUID(),
      name,
      lastname,
      email,
      password,
      1, // rol por defecto
      status,
    );
  }

  updatePassword(newPassword: string): User {
    return new User(
      this.id,
      this.name,
      this.lastname,
      this.email,
      newPassword,
      this.rol,
      this.status,
      this.createdAt,
      new Date(),
    );
  }

  updateStatus(newStatus: boolean): User {
    return new User(
      this.id,
      this.name,
      this.lastname,
      this.email,
      this.password,
      this.rol,
      newStatus,
      this.createdAt,
      new Date(),
    );
  }

  getFullName(): string {
    return `${this.name} ${this.lastname}`;
  }
}