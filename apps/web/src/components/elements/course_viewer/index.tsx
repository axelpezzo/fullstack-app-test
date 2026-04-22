import { DIRECTUS_URL } from '@/consts';
import type { ContentItem } from '@/types';
import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { ViewerState } from './types';
import type { CourseViewerProps } from './types';

export default function CourseViewer({ contentId }: CourseViewerProps) {
  const [state, setState] = useState<ViewerState>(ViewerState.Empty);
  const [content, setContent] = useState<ContentItem | null>(null);

  useEffect(() => {
    if (!contentId) {
      setState(ViewerState.Empty);
      setContent(null);
      return;
    }

    let active = true;
    setState(ViewerState.Loading);

    fetch(`${DIRECTUS_URL}/items/content/${contentId}`)
      .then((res) => {
        if (!res.ok) throw new Error('Content not found');
        return res.json() as Promise<{ data: ContentItem }>;
      })
      .then((data) => {
        if (active) {
          setContent(data.data);
          setState(ViewerState.Ready);
        }
      })
      .catch(() => {
        if (active) setState(ViewerState.Error);
      });

    return () => {
      active = false;
    };
  }, [contentId]);

  if (state === ViewerState.Empty) {
    return (
      <p className="text-sm text-muted-foreground">
        Seleziona un contenuto dal menu.
      </p>
    );
  }

  if (state === ViewerState.Loading) {
    return (
      <p className="text-sm text-muted-foreground animate-pulse">
        Caricamento contenuto...
      </p>
    );
  }

  if (state === ViewerState.Error || !content) {
    return (
      <p className="text-sm text-destructive">Errore durante il caricamento.</p>
    );
  }

  return (
    <article className="max-w-none">
      <h1 className="mb-4 text-2xl font-bold">{content.title}</h1>
      <div className="prose prose-neutral">
        <ReactMarkdown>{content.body}</ReactMarkdown>
      </div>
    </article>
  );
}
