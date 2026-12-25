import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { REAL_PREVIEW } from '../../__fixtures__';
import { PreviewQuiz } from '../preview-quiz';

describe('the preview quiz', () => {
  const markup = renderToStaticMarkup(<PreviewQuiz previews={[REAL_PREVIEW]} />);

  it('opens on the first question with its choices and how many there are', () => {
    expect(markup).toContain(`Question 1 of ${REAL_PREVIEW.questions.length}`);
    expect(markup).toContain('Fixture: which is correct about Chemistry?');
    expect(markup.match(/type="radio"/g)).toHaveLength(4);
  });

  it('continues on the app that served the questions', () => {
    expect(REAL_PREVIEW.start_url).toBe('http://127.0.0.1:8000/diagnostic/start');
  });

  it('will not move on until something is chosen', () => {
    expect(markup).toMatch(/<button[^>]*disabled[^>]*>[^<]*Next question/);
  });
});
