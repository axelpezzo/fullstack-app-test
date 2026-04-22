import { DIRECTUS_URL } from '@/consts';
import type { Course } from '@/types';
import { useEffect, useState } from 'react';

const FIELDS = '*,units.*,units.modules.*,units.modules.content.*';

export function useCourse(courseId: string | undefined) {
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!courseId) return;

    let active = true;
    setLoading(true);
    setError(null);

    fetch(`${DIRECTUS_URL}/items/courses/${courseId}?fields=${FIELDS}`)
      .then((res) => {
        if (!res.ok) throw new Error('Course not found');
        return res.json() as Promise<{ data: Course }>;
      })
      .then((data) => {
        if (active) setCourse(data.data);
      })
      .catch((err: unknown) => {
        if (active)
          setError(err instanceof Error ? err.message : 'Unexpected error');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [courseId]);

  return { course, loading, error };
}
