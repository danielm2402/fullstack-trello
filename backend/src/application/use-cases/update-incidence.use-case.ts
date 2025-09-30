import { Incidence, IncidenceStatus, IncidencePriority } from '../../domain/entities/incidence.entity';
import { IncidenceRepository } from '../../domain/repositories/incidence.repository';


export interface UpdateIncidenceDto {
    title?: string;
    description?: string;
    status?: IncidenceStatus;
    priority?: IncidencePriority;
}

export class UpdateIncidenceUseCase {
    constructor(private readonly incidenceRepository: IncidenceRepository) { }

    async execute(id: string, dataToUpdate: UpdateIncidenceDto): Promise<Incidence | null> {
        const updatedData = {
            ...dataToUpdate,
            updatedAt: new Date()
        }
        return await this.incidenceRepository.update(id, updatedData);
    }
}