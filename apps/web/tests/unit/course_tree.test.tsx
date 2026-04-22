import { fireEvent, render, screen } from '@testing-library/react';
import CourseTree from '../../src/components/elements/course_tree';
import type { Course } from '../../src/types';

const course: Course = {
  id: 'course-1',
  title: 'Corso Test',
  description: null,
  status: 'published',
  units: [
    {
      id: 'unit-1',
      course_id: 'course-1',
      title: 'Unit 1',
      sort: 1,
      modules: [
        {
          id: 'module-1',
          unit_id: 'unit-1',
          title: 'Module 1',
          sort: 1,
          content: [
            {
              id: 'content-1',
              module_id: 'module-1',
              title: 'Content 1',
              body: 'Body',
              content_type: 'text',
              sort: 1
            }
          ]
        }
      ]
    }
  ]
};

describe('CourseTree', () => {
  it('renders nodes and selects content', () => {
    const onSelect = vi.fn();

    render(<CourseTree course={course} onSelectContent={onSelect} selectedContentId={null} />);

    expect(screen.getByText('Unit 1')).toBeInTheDocument();
    expect(screen.getByText('Module 1')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Content 1'));
    expect(onSelect).toHaveBeenCalledWith('content-1');
  });

  it('collapses unit node', () => {
    render(<CourseTree course={course} onSelectContent={() => {}} selectedContentId={null} />);

    const toggle = screen.getByRole('button', { name: /unit 1/i });
    fireEvent.click(toggle);
    expect(screen.queryByText('Module 1')).not.toBeInTheDocument();
  });
});
