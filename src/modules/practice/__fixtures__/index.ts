import { PracticeListResponseSchema, type PracticeProgram } from '../types';
import list from './practice.json';

/** The answer of the real app (`GET /api/v1/practice`), parsed by the schema the site uses. */
export const REAL_PRACTICE: PracticeProgram[] = PracticeListResponseSchema.parse(list).data;
