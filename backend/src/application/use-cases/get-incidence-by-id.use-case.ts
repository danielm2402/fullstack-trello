import { Incidence } from '../../domain/entities/incidence.entity';
import { IncidenceRepository } from '../../domain/repositories/incidence.repository';

export class GetIncidenceByIdUseCase {
    constructor(private readonly incidenceRepository: IncidenceRepository) { }

    async execute(id: string): Promise<Incidence | null> {
        return await this.incidenceRepository.findById(id);
    }
}