import { Incidence } from '../../domain/entities/incidence.entity';
import { IncidenceRepository, PaginatedIncidenceResult, FindIncidencesParams } from '../../domain/repositories/incidence.repository';
import { IncidenceModel } from '../database/incidence.model';
import { FilterQuery } from 'mongoose';

export class MongoIncidenceRepository implements IncidenceRepository {

    async create(incidence: Incidence): Promise<Incidence> {
        const newIncidence = new IncidenceModel(incidence);
        await newIncidence.save();
        return newIncidence.toJSON() as Incidence;
    }

    async getAll(): Promise<Incidence[]> {
        const incidences = await IncidenceModel.find().exec();
        return incidences.map(inc => inc.toJSON() as Incidence);
    }

    async findById(id: string): Promise<Incidence | null> {
        const incidence = await IncidenceModel.findById(id).exec();
        return incidence ? incidence.toJSON() as Incidence : null;
    }

    async update(id: string, dataToUpdate: Partial<Incidence>): Promise<Incidence | null> {
        const updatedIncidence = await IncidenceModel.findByIdAndUpdate(id, dataToUpdate, { new: true }).exec();
        return updatedIncidence ? updatedIncidence.toJSON() as Incidence : null;
    }

    async delete(id: string): Promise<boolean> {
        const result = await IncidenceModel.findByIdAndDelete(id).exec();
        return result !== null;
    }

    async find(params: FindIncidencesParams): Promise<PaginatedIncidenceResult> {
        const { page = 1, limit = 10, status, priority, search } = params;

        const query: FilterQuery<Incidence> = {};

        if (status) {
            query.status = status;
        }
        if (priority) {
            query.priority = priority;
        }
        if (search) {
            const searchRegex = { $regex: search, $options: 'i' };
            query.$or = [
                { title: searchRegex },
                { description: searchRegex }
            ];
        }

        const total = await IncidenceModel.countDocuments(query);

        const incidencesData = await IncidenceModel.find(query)
            .limit(limit)
            .skip((page - 1) * limit)
            .exec();

        const data = incidencesData.map(inc => inc.toJSON() as Incidence);

        return {
            data,
            total,
            page,
            totalPages: Math.ceil(total / limit),
        };
    }
}