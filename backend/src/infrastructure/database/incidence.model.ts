import { Schema, model } from 'mongoose';
import { Incidence, IncidenceStatus, IncidencePriority } from '../../domain/entities/incidence.entity';

const incidenceSchema = new Schema<Incidence>({
    title: { type: String, required: true },
    description: { type: String, required: true },
    status: {
        type: String,
        enum: Object.values(IncidenceStatus),
        default: IncidenceStatus.OPEN,
    },
    priority: {
        type: String,
        enum: Object.values(IncidencePriority),
        default: IncidencePriority.MEDIUM,
    },
    creatorId: {
        type: String,
        required: true,
    },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date },
});


incidenceSchema.set('toJSON', {
    transform: (document, returnedObject) => {
        const { _id, __v, ...rest } = returnedObject;
        return { id: _id.toString(), ...rest };
    }
});


export const IncidenceModel = model<Incidence>('Incidence', incidenceSchema);