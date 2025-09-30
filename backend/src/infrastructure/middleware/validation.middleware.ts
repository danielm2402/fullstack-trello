import { Request, Response, NextFunction } from 'express';
import { z, ZodError } from 'zod';
import { IncidencePriority, IncidenceStatus } from '../../domain/entities/incidence.entity';

export const createIncidenceSchema = z.object({
    body: z.object({
        title: z
            .string()
            .min(3, 'El título debe tener al menos 3 caracteres'),

        description: z
            .string()
            .min(3, 'La descripción debe tener al menos 3 caracteres'),

        priority: z.nativeEnum(IncidencePriority).optional(),
        status: z.nativeEnum(IncidenceStatus).optional(),
    }),
});

export const validate = (schema: z.ZodObject<any>) =>
    (req: Request, res: Response, next: NextFunction) => {
        try {
            schema.parse({
                body: req.body,
                query: req.query,
                params: req.params,
            });
            next();
        } catch (error) {
            if (error instanceof ZodError) {
                return res.status(400).json(
                    error.issues.map(issue => ({
                        path: issue.path.join('.'),
                        message: issue.message,
                    }))
                );
            }
            return res.status(500).json({ message: 'Internal server error' });
        }
    };