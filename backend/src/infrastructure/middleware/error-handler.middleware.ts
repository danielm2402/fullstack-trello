import { Request, Response, NextFunction, ErrorRequestHandler } from 'express';

export const errorHandler: ErrorRequestHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error(err.stack);

    res.status(500).json({
        message: 'Ocurrió un error inesperado en el servidor.',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined,
    });
};