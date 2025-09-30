import bcrypt from 'bcryptjs';
import { User } from '../../domain/entities/user.entity';
import { UserRepository } from '../../domain/repositories/user.repository';

export class RegisterUserUseCase {
    constructor(private readonly userRepository: UserRepository) { }

    async execute(userDto: Omit<User, 'id'>): Promise<User> {
        const existingUser = await this.userRepository.findByEmail(userDto.email);
        if (existingUser) {
            throw new Error('User with this email already exists.');
        }

        const hashedPassword = await bcrypt.hash(userDto.password, 10);

        const newUser = {
            ...userDto,
            password: hashedPassword,
        };

        return await this.userRepository.create(newUser);
    }
}