import { PaginatedIncidenceResult, IncidenceRepository, FindIncidencesParams } from '../../domain/repositories/incidence.repository';

export class FindIncidencesUseCase {
    constructor(private readonly incidenceRepository: IncidenceRepository) { }

    async execute(params: FindIncidencesParams): Promise<PaginatedIncidenceResult> {
        const page = params.page || 1;
        const limit = params.limit || 10;

        // Pasamos los parámetros al repositorio
        return await this.incidenceRepository.find({ ...params, page, limit });
    }
}