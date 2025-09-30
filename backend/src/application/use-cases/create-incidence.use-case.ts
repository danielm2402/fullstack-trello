
import { Incidence, IncidenceStatus, IncidencePriority } from '../../domain/entities/incidence.entity';
import { IncidenceRepository } from '../../domain/repositories/incidence.repository';


export interface CreateIncidenceDto {
    title: string;
    description: string;
    creatorId: string;
}

export class CreateIncidenceUseCase {

    constructor(private readonly incidenceRepository: IncidenceRepository) { }

    async execute(createIncidenceDto: CreateIncidenceDto): Promise<Incidence> {

        const newIncidence: Incidence = {
            ...createIncidenceDto,
            status: IncidenceStatus.OPEN,
            priority: IncidencePriority.MEDIUM,
            createdAt: new Date(),
        };

        const createdIncidence = await this.incidenceRepository.create(newIncidence);

        return createdIncidence;
    }
}