import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserRepository } from '../../domain/repositories/user.repository';
import { User } from '../../domain/entities/user.entity';

type LoginDto = Pick<User, 'email' | 'password'>;
type LoginResponse = { user: Omit<User, 'password'>, token: string };

export class LoginUserUseCase {
    constructor(private readonly userRepository: UserRepository) { }

    async execute(loginDto: LoginDto): Promise<LoginResponse> {
        const user = await this.userRepository.findByEmail(loginDto.email);
        if (!user) {
            throw new Error('Invalid credentials.');
        }

        const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
        if (!isPasswordValid) {
            throw new Error('Invalid credentials.');
        }

        const jwtSecret = process.env.JWT_SECRET;
        if (!jwtSecret) {
            throw new Error('JWT_SECRET is not defined in environment variables.');
        }

        const token = jwt.sign({ id: user.id, email: user.email }, jwtSecret, { expiresIn: '1h' });

        const { password, ...userWithoutPassword } = user;

        return {
            user: userWithoutPassword,
            token,
        };
    }
}