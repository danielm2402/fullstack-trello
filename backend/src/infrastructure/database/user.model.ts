import { Schema, model } from 'mongoose';
import { User } from '../../domain/entities/user.entity';

const userSchema = new Schema<User>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
});

userSchema.set('toJSON', {
    transform: (document, returnedObject) => {
        const { _id, __v, password, ...rest } = returnedObject;
        return { id: _id.toString(), ...rest };
    }
});

export const UserModel = model<User>('User', userSchema);