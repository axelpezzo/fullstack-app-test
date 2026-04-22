import { authenticate, post } from './client.ts';
import { courses } from './data.ts';

const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? 'admin@example.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? 'admin';

async function run() {
  console.log('Connessione a Directus...');
  await authenticate(ADMIN_EMAIL, ADMIN_PASSWORD);
  console.log('Autenticato.\n');

  const createdIds: string[] = [];

  for (const courseData of courses) {
    const { units, ...courseFields } = courseData;

    const course = await post<{ id: string }>('courses', courseFields);
    createdIds.push(course.id);
    console.log(`Corso: ${course.id} — ${courseFields.title}`);

    for (const unitData of units) {
      const { modules, ...unitFields } = unitData;

      const unit = await post<{ id: string }>('units', { ...unitFields, course_id: course.id });
      console.log(`  Unit: ${unit.id} — ${unitFields.title}`);

      for (const moduleData of modules) {
        const { content, ...moduleFields } = moduleData;

        const mod = await post<{ id: string }>('modules', { ...moduleFields, unit_id: unit.id });
        console.log(`    Module: ${mod.id} — ${moduleFields.title}`);

        for (const contentData of content) {
          const item = await post<{ id: string }>('content', { ...contentData, module_id: mod.id });
          console.log(`      Content: ${item.id} — ${contentData.title}`);
        }
      }
    }
  }

  console.log('\nSeed completato.');
  console.log(`\nAggiungi in apps/web/.env.local:\nVITE_DEFAULT_COURSE_ID=${createdIds[0]}`);
}

run().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
