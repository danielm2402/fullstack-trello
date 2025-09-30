import { Request, Response } from 'express';
import { CreateIncidenceUseCase } from '../../application/use-cases/create-incidence.use-case';
import { FindIncidencesUseCase } from '../../application/use-cases/find-incidences.use-case';
import { GetIncidenceByIdUseCase } from '../../application/use-cases/get-incidence-by-id.use-case';
import { UpdateIncidenceUseCase } from '../../application/use-cases/update-incidence.use-case';
import { DeleteIncidenceUseCase } from '../../application/use-cases/delete-incidence.use-case';

interface AuthRequest extends Request {
    user?: { id: string };
}

export class IncidenceController {
    constructor(
        private readonly createIncidenceUseCase: CreateIncidenceUseCase,
        private readonly findIncidencesUseCase: FindIncidencesUseCase,
        private readonly getIncidenceByIdUseCase: GetIncidenceByIdUseCase,
        private readonly updateIncidenceUseCase: UpdateIncidenceUseCase,
        private readonly deleteIncidenceUseCase: DeleteIncidenceUseCase
    ) { }

    async create(req: AuthRequest, res: Response): Promise<void> {
        if (!req.user) {
            res.status(401).json({ message: 'Authentication error' });
            return;
        }

        const createIncidenceDto = {
            ...req.body,
            creatorId: req.user.id,
        };

        const incidence = await this.createIncidenceUseCase.execute(createIncidenceDto);
        res.status(201).json(incidence);
    }

    async find(req: Request, res: Response): Promise<void> {
        const params = {
            page: req.query.page ? parseInt(req.query.page as string, 10) : undefined,
            limit: req.query.limit ? parseInt(req.query.limit as string, 10) : undefined,
            status: req.query.status as any,
            priority: req.query.priority as any,
            search: req.query.search as string,
        };

        const result = await this.findIncidencesUseCase.execute(params);
        res.status(200).json(result);
    }

    async getById(req: Request, res: Response): Promise<void> {
        const incidence = await this.getIncidenceByIdUseCase.execute(req.params.id);
        if (incidence) {
            res.status(200).json(incidence);
        } else {
            res.status(404).json({ message: 'Incidence not found' });
        }
    }

    async update(req: Request, res: Response): Promise<void> {
        const updatedIncidence = await this.updateIncidenceUseCase.execute(req.params.id, req.body);
        if (updatedIncidence) {
            res.status(200).json(updatedIncidence);
        } else {
            res.status(44).json({ message: 'Incidence not found' });
        }
    }

    async delete(req: Request, res: Response): Promise<void> {
        const success = await this.deleteIncidenceUseCase.execute(req.params.id);
        if (success) {
            res.status(204).send();
        } else {
            res.status(404).json({ message: 'Incidence not found' });
        }
    }
}