import type { Course } from '../../../types';

export interface TreeNode {
  id: string;
  title: string;
  level: 'unit' | 'module' | 'content';
}

export interface CourseTreeProps {
  course: Course;
  selectedContentId: string | null;
  onSelectContent: (contentId: string) => void;
}
