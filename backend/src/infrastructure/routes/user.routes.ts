// src/infrastructure/routes/user.routes.ts
import { Router } from 'express';
import { MongoUserRepository } from '../repositories/mongo-user.repository';
import { RegisterUserUseCase } from '../../application/use-cases/register-user.use-case';
import { LoginUserUseCase } from '../../application/use-cases/login-user.use-case';
import { UserController } from '../controllers/user.controller';

const router = Router();

const userRepository = new MongoUserRepository();
const registerUserUseCase = new RegisterUserUseCase(userRepository);
const loginUserUseCase = new LoginUserUseCase(userRepository);
const userController = new UserController(registerUserUseCase, loginUserUseCase);

router.post('/register', (req, res) => userController.register(req, res));
router.post('/login', (req, res) => userController.login(req, res));

export default router;