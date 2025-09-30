// src/infrastructure/routes/incidence.routes.ts
import { Router } from 'express';
import { MongoIncidenceRepository } from '../repositories/mongo-incidence.repository';
import { CreateIncidenceUseCase } from '../../application/use-cases/create-incidence.use-case';
import { FindIncidencesUseCase } from '../../application/use-cases/find-incidences.use-case';
import { IncidenceController } from '../controllers/incidence.controller';
import { GetIncidenceByIdUseCase } from '../../application/use-cases/get-incidence-by-id.use-case';
import { UpdateIncidenceUseCase } from '../../application/use-cases/update-incidence.use-case';
import { DeleteIncidenceUseCase } from '../../application/use-cases/delete-incidence.use-case';
import { authMiddleware } from '../middleware/auth.middleware';
import { validate, createIncidenceSchema } from '../middleware/validation.middleware';

const router = Router();


const incidenceRepository = new MongoIncidenceRepository();


const createIncidenceUseCase = new CreateIncidenceUseCase(incidenceRepository);
const findIncidencesUseCase = new FindIncidencesUseCase(incidenceRepository);
const getIncidenceByIdUseCase = new GetIncidenceByIdUseCase(incidenceRepository);
const updateIncidenceUseCase = new UpdateIncidenceUseCase(incidenceRepository);
const deleteIncidenceUseCase = new DeleteIncidenceUseCase(incidenceRepository);


const incidenceController = new IncidenceController(
    createIncidenceUseCase,
    findIncidencesUseCase,
    getIncidenceByIdUseCase,
    updateIncidenceUseCase,
    deleteIncidenceUseCase
);


router.use(authMiddleware);

router.post('/', validate(createIncidenceSchema), (req, res) => incidenceController.create(req, res));
router.get('/', (req, res) => incidenceController.find(req, res));
router.get('/:id', (req, res) => incidenceController.getById(req, res));
router.put('/:id', (req, res) => incidenceController.update(req, res));
router.delete('/:id', (req, res) => incidenceController.delete(req, res));

export default router;