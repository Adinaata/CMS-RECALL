import { Router } from 'express';
import { listPages, createPage } from './page.controller.js';

export const pageRouter = Router();

pageRouter.get('/', listPages);
pageRouter.post('/', createPage);
