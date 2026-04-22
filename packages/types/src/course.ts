export interface Course {
  id: string;
  title: string;
  description: string | null;
  status: 'published' | 'draft';
  units: Unit[];
}

export interface Unit {
  id: string;
  course_id: string;
  title: string;
  sort: number;
  modules: Module[];
}

export interface Module {
  id: string;
  unit_id: string;
  title: string;
  sort: number;
  content: ContentItem[];
}

export interface ContentItem {
  id: string;
  module_id: string;
  title: string;
  body: string;
  content_type: 'text' | 'video' | 'quiz';
  sort: number;
}
