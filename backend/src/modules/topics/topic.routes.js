import { Router } from 'express';
import { requireAuth } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import { validateCreateTopic, validateUpdateTopic } from './topic.validator.js';
import { listTopics, createTopic, updateTopic, deleteTopic } from './topic.controller.js';

export const topicRouter = Router();

topicRouter.get('/', listTopics);
topicRouter.post('/', requireAuth, validate(validateCreateTopic), createTopic);
topicRouter.put('/:id', requireAuth, validate(validateUpdateTopic), updateTopic);
topicRouter.delete('/:id', requireAuth, deleteTopic);
