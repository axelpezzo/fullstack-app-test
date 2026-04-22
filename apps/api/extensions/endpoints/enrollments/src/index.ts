import { defineEndpoint } from '@directus/extensions-sdk';

interface EnrollmentBody {
  course_id?: string;
}

export default defineEndpoint((router, { database }) => {
  router.post('/', async (req, res) => {
    const userId = req.accountability?.user;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { course_id } = req.body as EnrollmentBody;
    if (!course_id) {
      return res.status(400).json({ error: 'course_id is required' });
    }

    const course = await database('courses').where({ id: course_id }).first();
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    const existing = await database('enrollments').where({ user_id: userId, course_id }).first();
    if (existing) {
      return res.status(409).json({ error: 'Already enrolled' });
    }

    const [created] = await database('enrollments')
      .insert({ user_id: userId, course_id })
      .returning(['id', 'user_id', 'course_id', 'enrolled_at']);

    return res.status(201).json(created);
  });

  router.get('/mine', async (req, res) => {
    const userId = req.accountability?.user;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const rows = await database('enrollments')
      .where({ 'enrollments.user_id': userId })
      .join('courses', 'enrollments.course_id', 'courses.id')
      .select('enrollments.*', 'courses.title as course_title')
      .orderBy('enrollments.enrolled_at', 'desc');

    return res.json({ data: rows });
  });
});
