export interface Enrollment {
  id: string;
  user_id: string;
  course_id: string;
  enrolled_at: string;
  course_title?: string;
}

export interface EnrollmentRequest {
  course_id: string;
}
