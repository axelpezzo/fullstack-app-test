import AIChat from '@/components/elements/ai_chat';
import CourseTree from '@/components/elements/course_tree';
import CourseViewer from '@/components/elements/course_viewer';
import { useCourse } from '@/hooks/useCourse';
import { BookOpen, FileText, MessageSquare } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';

type MobileTab = 'tree' | 'viewer' | 'chat';

const MOBILE_TABS: { id: MobileTab; label: string; icon: React.ReactNode }[] = [
  { id: 'tree', label: 'Contenuti', icon: <BookOpen size={20} /> },
  { id: 'viewer', label: 'Lezione', icon: <FileText size={20} /> },
  { id: 'chat', label: 'Chat', icon: <MessageSquare size={20} /> },
];

export default function Layout() {
  const params = useParams();
  const courseId = params.id ?? import.meta.env.VITE_DEFAULT_COURSE_ID;
  const { course, loading, error } = useCourse(courseId);
  const [selectedContentId, setSelectedContentId] = useState<string | null>(
    null,
  );
  const [mobileTab, setMobileTab] = useState<MobileTab>('viewer');

  const firstContentId = useMemo(() => {
    if (!course) return null;
    return (
      (course.units ?? []).flatMap((u) =>
        (u.modules ?? []).flatMap((m) => m.content ?? []),
      )[0]?.id ?? null
    );
  }, [course]);

  const resolvedContentId = selectedContentId ?? firstContentId;

  function handleSelectContent(id: string) {
    setSelectedContentId(id);
    setMobileTab('viewer');
  }

  return (
    <div className="flex flex-col h-dvh">
      <main className="flex-1 min-h-0 flex flex-col md:grid md:grid-cols-[280px_1fr_320px]">
        {/* Left sidebar — course tree */}
        <aside
          className={`flex-col border-r p-4 overflow-auto gap-4 ${mobileTab === 'tree' ? 'flex' : 'hidden'} md:flex`}
        >
          <div>
            <h2 className="mb-3 font-semibold text-sm uppercase tracking-wide text-muted-foreground">
              {course?.title ?? 'Corso'}
            </h2>
            {loading && (
              <p className="text-sm text-muted-foreground">Caricamento...</p>
            )}
            {error && <p className="text-sm text-destructive">{error}</p>}
            {course && (
              <CourseTree
                course={course}
                onSelectContent={handleSelectContent}
                selectedContentId={resolvedContentId}
              />
            )}
          </div>
        </aside>

        {/* Center — content viewer */}
        <section
          className={`flex-1 p-4 overflow-auto ${mobileTab === 'viewer' ? 'block' : 'hidden'} md:block`}
        >
          <CourseViewer contentId={resolvedContentId} />
        </section>

        {/* Right sidebar — AI chat */}
        <aside
          className={`border-l p-4 overflow-auto flex flex-col ${mobileTab === 'chat' ? 'flex' : 'hidden'} md:flex`}
        >
          <AIChat />
        </aside>
      </main>

      {/* Mobile bottom navigation */}
      <nav className="md:hidden shrink-0 border-t bg-background flex">
        {MOBILE_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMobileTab(tab.id)}
            className={`flex flex-1 flex-col items-center justify-center gap-1 py-2 text-xs transition-colors ${
              mobileTab === tab.id ? 'text-foreground' : 'text-muted-foreground'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
