import { Router } from 'express';
import { validate } from '../../middlewares/validate.js';
import { requireAuth } from '../../middlewares/auth.js';
import { validateLogin } from './auth.validator.js';
import { login, me } from './auth.controller.js';

export const authRouter = Router();

authRouter.post('/login', validate(validateLogin), login);
authRouter.get('/me', requireAuth, me);
