import { Router } from 'express';
import { listTags } from './tag.controller.js';

export const tagRouter = Router();

tagRouter.get('/', listTags);
