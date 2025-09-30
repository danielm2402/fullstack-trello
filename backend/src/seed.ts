import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { UserModel } from './infrastructure/database/user.model';

const testUsers = [
    {
        name: 'Usuario Uno',
        email: 'user1@test.com',
        password: 'password123',
    },
    {
        name: 'Usuario Dos',
        email: 'user2@test.com',
        password: 'password456',
    },
];

const seedDatabase = async () => {
    console.log('--- Starting seedingggg ---');


    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
        console.error('MONGO_URI is not defined.');
        return;
    }
    await mongoose.connect(mongoUri);

    for (const userData of testUsers) {
        const existingUser = await UserModel.findOne({ email: userData.email });

        if (existingUser) {
            console.log(`User ${userData.email} already exists`);
        } else {
            const hashedPassword = await bcrypt.hash(userData.password, 10);
            await UserModel.create({
                ...userData,
                password: hashedPassword,
            });
            console.log(`User ${userData.email} created successfully.`);
        }
    }

};

seedDatabase()
    .catch((error) => {
        console.error('Error seeding database:', error);
    })
    .finally(() => {
        mongoose.disconnect();
    });