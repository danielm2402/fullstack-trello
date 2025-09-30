export enum IncidenceStatus {
    OPEN = 'open',
    IN_PROGRESS = 'in_progress',
    CLOSED = 'closed',
}

export enum IncidencePriority {
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high',
}

export interface Incidence {
    id?: string;
    title: string;
    description: string;
    status: IncidenceStatus;
    priority: IncidencePriority;
    creatorId: string;
    createdAt: Date;
    updatedAt?: Date;
}