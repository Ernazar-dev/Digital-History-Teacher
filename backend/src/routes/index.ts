import { Router } from 'express';
import { prisma } from '../config/prisma';
import { adminRouter } from '../modules/admin/admin.routes';
import { analyticsRouter } from '../modules/analytics/analytics.routes';
import { authRouter } from '../modules/auth/auth.routes';
import { periodsRouter, topicsRouter } from '../modules/catalog/catalog.routes';
import { exploreRouter } from '../modules/explore/explore.routes';
import { groupsRouter } from '../modules/groups/groups.routes';
import { progressRouter } from '../modules/progress/progress.routes';
import { messagesRouter } from '../modules/messages/messages.routes';
import { lessonsRouter } from '../modules/lessons/lessons.routes';
import { mediaRouter } from '../modules/media/media.routes';
import { portfoliosRouter } from '../modules/portfolios/portfolios.routes';
import { settingsRouter } from '../modules/settings/settings.routes';
import { sourcesRouter } from '../modules/sources/sources.routes';
import { testsRouter } from '../modules/tests/tests.routes';
import { usersRouter } from '../modules/users/users.routes';
import { virtualRouter } from '../modules/virtual-museum/virtual.routes';

export const apiRouter = Router();

// Standart holatda bazaga SELECT 1 yuborilmaydi: keep-alive / Render health pinglari Neon'ni doim uyg'oq
// ushlab, oylik compute kvotasini (100 CU-hrs) tugatib qo'ymasligi uchun. Baza holatini ko'rish uchun: ?db=1
apiRouter.get('/health', async (req, res) => {
  const checkDb = req.query.db === '1' || req.query.db === 'true';
  const db = checkDb
    ? await prisma.$queryRaw`SELECT 1`.then(
        () => 'up',
        () => 'down',
      )
    : 'skipped';
  res.json({ data: { status: 'ok', db, time: new Date().toISOString() } });
});
apiRouter.use('/auth', authRouter);
apiRouter.use('/users', usersRouter);
apiRouter.use('/groups', groupsRouter);
apiRouter.use('/progress', progressRouter);
apiRouter.use('/periods', periodsRouter);
apiRouter.use('/topics', topicsRouter);
apiRouter.use('/sources', sourcesRouter);
apiRouter.use('/virtual-objects', virtualRouter);
apiRouter.use('/tests', testsRouter);
apiRouter.use('/lessons', lessonsRouter);
apiRouter.use('/portfolios', portfoliosRouter);
apiRouter.use('/analytics', analyticsRouter);
apiRouter.use('/admin', adminRouter);
apiRouter.use('/media', mediaRouter);
apiRouter.use('/settings', settingsRouter);
apiRouter.use('/messages', messagesRouter);
apiRouter.use('/explore', exploreRouter);
