export type {
  ContentItem,
  Course,
  Enrollment,
  EnrollmentRequest,
  Module,
  Unit,
} from '@directus-webapp/types';

export interface EnrollmentState {
  status: 'idle' | 'loading' | 'enrolled' | 'error';
  message?: string;
}
