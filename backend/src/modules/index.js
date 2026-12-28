import { Router } from 'express';
import { healthRouter } from './health/health.routes.js';
import { authRouter } from './auth/auth.routes.js';
import { postRouter } from './posts/post.routes.js';
import { pageRouter } from './pages/page.routes.js';
import { mediaRouter } from './media/media.routes.js';
import { userRouter } from './users/user.routes.js';
import { topicRouter } from './topics/topic.routes.js';
import { tagRouter } from './tags/tag.routes.js';
import { conceptRouter } from './concepts/concept.routes.js';
import { flashcardRouter } from './flashcards/flashcard.routes.js';
import { resourceRouter } from './resources/resource.routes.js';
import { reviewRouter } from './reviews/review.routes.js';
import { dashboardRouter } from './dashboard/dashboard.routes.js';

/**
 * Central module registry.
 * To add a new CMS feature, create a folder in src/modules/<name>
 * and mount its router here.
 */
export function registerModules() {
  const router = Router();

  router.use('/health', healthRouter);
  router.use('/auth', authRouter);
  router.use('/dashboard', dashboardRouter);
  router.use('/topics', topicRouter);
  router.use('/tags', tagRouter);
  router.use('/concepts', conceptRouter);
  router.use('/flashcards', flashcardRouter);
  router.use('/resources', resourceRouter);
  router.use('/reviews', reviewRouter);

  // Legacy scaffold routes
  router.use('/posts', postRouter);
  router.use('/pages', pageRouter);
  router.use('/media', mediaRouter);
  router.use('/users', userRouter);

  return router;
}
