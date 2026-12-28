import { Router } from 'express';
import { listMedia } from './media.controller.js';

export const mediaRouter = Router();

mediaRouter.get('/', listMedia);
