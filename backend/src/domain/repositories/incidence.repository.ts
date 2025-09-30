import { Incidence, IncidenceStatus, IncidencePriority } from '../entities/incidence.entity';

export interface FindIncidencesParams {
    page?: number;
    limit?: number;
    status?: IncidenceStatus;
    priority?: IncidencePriority;
    search?: string;
}

export interface PaginatedIncidenceResult {
    data: Incidence[];
    total: number;
    page: number;
    totalPages: number;
}
export interface IncidenceRepository {
    create(incidence: Incidence): Promise<Incidence>;
    find(params: FindIncidencesParams): Promise<PaginatedIncidenceResult>;
    findById(id: string): Promise<Incidence | null>;
    update(id: string, incidence: Partial<Incidence>): Promise<Incidence | null>;
    delete(id: string): Promise<boolean>;
}