// src/infrastructure/repositories/mongo-user.repository.ts
import { User } from '../../domain/entities/user.entity';
import { UserRepository } from '../../domain/repositories/user.repository';
import { UserModel } from '../database/user.model';

export class MongoUserRepository implements UserRepository {
    async create(user: User): Promise<User> {
        const newUser = new UserModel(user);
        await newUser.save();
        return newUser.toJSON() as User;
    }

    async findByEmail(email: string): Promise<User | null> {
        return await UserModel.findOne({ email }).exec();
    }

    async findById(id: string): Promise<User | null> {
        const user = await UserModel.findById(id).exec();
        return user ? user.toJSON() as User : null;
    }
}