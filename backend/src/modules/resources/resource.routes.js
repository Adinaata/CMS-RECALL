import { Router } from 'express';
import { requireAuth } from '../../middlewares/auth.js';
import { deleteResource } from './resource.controller.js';

export const resourceRouter = Router();

resourceRouter.delete('/:id', requireAuth, deleteResource);
