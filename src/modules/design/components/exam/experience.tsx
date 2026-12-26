'use client';

import Image from 'next/image';
import type { Tool } from '../../lib/exams';
import { useTabs } from '../use-tabs';
import { DrawnDashboard } from './drawn-dashboard';

interface ExperienceProps {
  readonly exam: 'teas' | 'hesi' | 'nclex';
  readonly course: string;
  readonly tools: ReadonlyArray<Pick<Tool, 'key' | 'title' | 'text'>>;
}

/** The learning tools of the design, each with its view of the academy beside the list. */
export function Experience({ exam, course, tools }: ExperienceProps) {
  const { selected, tabProps } = useTabs(tools.map((tool) => tool.key));

  return (
    <div className="experience-grid">
      <div className="experience-menu" role="tablist" aria-label="Learning tools">
        {tools.map((tool) => (
          <button key={tool.key} className="exp" id={`exp-${tool.key}`} aria-controls="exp-panel" {...tabProps(tool.key)}>
            <strong>{tool.title}</strong>
            <small>{tool.text}</small>
          </button>
        ))}
      </div>
      <div className="product-preview" role="tabpanel" id="exp-panel" aria-labelledby={`exp-${selected}`}>
        <div className="browserbar">
          <i />
          <i />
          <i />
          <span>PrepFio learning academy{exam === 'teas' ? '' : ' · Illustrative preview'}</span>
        </div>
        {tools.map((tool) =>
          tool.key !== selected ? null : exam === 'teas' ? (
            <Image
              key={tool.key}
              src={`/images/design/${tool.key}.webp`}
              alt={`Preview of the PrepFio ${tool.title.toLowerCase()} dashboard`}
              width={1500}
              height={1000}
              sizes="(max-width: 850px) 100vw, 680px"
            />
          ) : (
            <DrawnDashboard key={tool.key} exam={exam} course={course} tool={tool.key} />
          ),
        )}
      </div>
    </div>
  );
}
