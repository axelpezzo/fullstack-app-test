import { Button } from '@/components/ui/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  FileText,
  Layers,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { FALLBACK_LABEL, INDENT_PX } from './consts';
import type { CourseTreeProps } from './types';

export default function CourseTree({
  course,
  onSelectContent,
  selectedContentId,
}: CourseTreeProps) {
  const [openUnits, setOpenUnits] = useState<Record<string, boolean>>({});
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({});

  const units = useMemo(
    () => [...(course.units ?? [])].sort((a, b) => a.sort - b.sort),
    [course.units],
  );

  return (
    <div className="space-y-1">
      {units.map((unit) => {
        const isUnitOpen = openUnits[unit.id] ?? true;

        return (
          <Collapsible
            key={unit.id}
            open={isUnitOpen}
            onOpenChange={(open) =>
              setOpenUnits((prev) => ({ ...prev, [unit.id]: open }))
            }
          >
            <CollapsibleTrigger asChild>
              <Button
                variant="ghost"
                className="w-full justify-start gap-2 px-2 font-medium"
              >
                {isUnitOpen ? (
                  <ChevronDown size={14} />
                ) : (
                  <ChevronRight size={14} />
                )}
                <BookOpen size={14} />
                {unit.title || FALLBACK_LABEL.unit}
              </Button>
            </CollapsibleTrigger>

            <CollapsibleContent>
              <div style={{ paddingLeft: INDENT_PX }} className="space-y-1">
                {[...(unit.modules ?? [])]
                  .sort((a, b) => a.sort - b.sort)
                  .map((mod) => {
                    const isModuleOpen = openModules[mod.id] ?? true;

                    return (
                      <Collapsible
                        key={mod.id}
                        open={isModuleOpen}
                        onOpenChange={(open) =>
                          setOpenModules((prev) => ({
                            ...prev,
                            [mod.id]: open,
                          }))
                        }
                      >
                        <CollapsibleTrigger asChild>
                          <Button
                            variant="ghost"
                            className="w-full justify-start gap-2 px-2 text-sm"
                          >
                            {isModuleOpen ? (
                              <ChevronDown size={12} />
                            ) : (
                              <ChevronRight size={12} />
                            )}
                            <Layers size={12} />
                            {mod.title || FALLBACK_LABEL.module}
                          </Button>
                        </CollapsibleTrigger>

                        <CollapsibleContent>
                          <ul
                            className="m-0 list-none space-y-0.5"
                            style={{ paddingLeft: INDENT_PX }}
                          >
                            {[...(mod.content ?? [])]
                              .sort((a, b) => a.sort - b.sort)
                              .map((item) => (
                                <li key={item.id}>
                                  <Button
                                    variant={
                                      selectedContentId === item.id
                                        ? 'secondary'
                                        : 'ghost'
                                    }
                                    size="sm"
                                    className="w-full justify-start gap-2 px-2"
                                    onClick={() => onSelectContent(item.id)}
                                  >
                                    <FileText size={12} />
                                    {item.title || FALLBACK_LABEL.content}
                                  </Button>
                                </li>
                              ))}
                          </ul>
                        </CollapsibleContent>
                      </Collapsible>
                    );
                  })}
              </div>
            </CollapsibleContent>
          </Collapsible>
        );
      })}
    </div>
  );
}
