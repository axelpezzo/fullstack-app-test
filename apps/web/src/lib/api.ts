import { DIRECTUS_URL } from '@/consts';
import type { Enrollment, EnrollmentRequest } from '@/types';

export async function createEnrollment(
  payload: EnrollmentRequest,
): Promise<Enrollment> {
  const response = await fetch(`${DIRECTUS_URL}/enrollments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;
    throw new Error(data?.error ?? 'Unable to enroll');
  }

  return (await response.json()) as Enrollment;
}
