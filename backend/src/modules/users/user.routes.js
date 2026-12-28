import { Router } from 'express';
import { listUsers } from './user.controller.js';

export const userRouter = Router();

userRouter.get('/', listUsers);
