'use client';

import { useRef, useState } from 'react';
import type { Curriculum } from '@/modules/curriculum/types';
import { unitSymbol } from '../../lib/curricula';

interface UnitListProps {
  readonly units: Curriculum['units'];
  /** The lesson whose opening the page shows, marked in the list. */
  readonly sample: { readonly unit: string; readonly title: string } | null;
}

/** The units of a subject as disclosures, with their lessons and objectives, and the design's expand-all. */
export function UnitList({ units, sample }: UnitListProps) {
  const list = useRef<HTMLDivElement>(null);
  const [allOpen, setAllOpen] = useState(false);
  const details = () => Array.from(list.current?.querySelectorAll<HTMLDetailsElement>('details.unit') ?? []);

  const freeUnit = units.findIndex((unit) => unit.name === sample?.unit);
  const freeLesson = units[freeUnit]?.lessons.findIndex((lesson) => lesson.title === sample?.title) ?? -1;

  const toggleAll = () => {
    const open = !details().every((unit) => unit.open);
    for (const unit of details()) unit.open = open;
    setAllOpen(open);
  };

  return (
    <>
      <div className="section-head">
        <div>
          <h2>What you&apos;ll learn</h2>
          <p>Expand a unit to explore the lessons and learning objectives.</p>
        </div>
        <button type="button" className="text-button" onClick={toggleAll}>
          {allOpen ? 'Collapse all' : 'Expand all'}
        </button>
      </div>
      <div className="unit-list" ref={list}>
        {units.map((unit, unitIndex) => (
          // Names are authored and may repeat; the list is never reordered, so positions identify its entries.
          <details className="unit" key={unitIndex} onToggle={() => setAllOpen(details().every((entry) => entry.open))}>
            <summary>
              <span className="unit-symbol" aria-hidden="true">{unitSymbol(unit.name)}</span>
              <span className="unit-name">
                <strong>{unit.name}</strong>
                {unit.summary ? <small>{unit.summary}</small> : null}
              </span>
              <span className="unit-count">{unit.lessons.length} lessons</span>
              <span className="chev" />
            </summary>
            <div className="lessons">
              {unit.lessons.map((lesson, lessonIndex) => {
                const free = unitIndex === freeUnit && lessonIndex === freeLesson;
                const objectives = [...new Set(lesson.objectives)];

                return (
                  <details className="lesson" key={lessonIndex}>
                    <summary>
                      <span className="lesson-symbol" aria-hidden="true">▤</span>
                      <span className="lesson-title">{lesson.title}</span>
                      {free ? <span className="free-label">Free sample</span> : null}
                      {lesson.estimated_minutes ? <span className="lesson-duration">{lesson.estimated_minutes} min</span> : null}
                      <span className="chev" />
                    </summary>
                    <div className="lesson-details">
                      {objectives.length > 0 ? (
                        <>
                          <h4>Learning objectives</h4>
                          <ul>
                            {objectives.map((objective) => (
                              <li key={objective}>{objective}</li>
                            ))}
                          </ul>
                        </>
                      ) : null}
                      {free ? <a className="button" href="#sample-lesson">Read sample lesson</a> : null}
                    </div>
                  </details>
                );
              })}
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
