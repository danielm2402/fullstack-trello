import { IncidenceRepository } from '../../domain/repositories/incidence.repository';

export class DeleteIncidenceUseCase {
    constructor(private readonly incidenceRepository: IncidenceRepository) { }

    async execute(id: string): Promise<boolean> {
        return await this.incidenceRepository.delete(id);
    }
}