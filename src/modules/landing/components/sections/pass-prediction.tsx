import { fetchPassPredictionSection } from '@/modules/sections/lib/api-client';
import { PassPredictionView } from './pass-prediction.view';

/**
 * Pass-prediction section. Server wrapper: fetches the
 * `sections/pass-prediction` singleton and hands it to the client view (which
 * owns the scroll-triggered score animation). Call sites render
 * `<PassPrediction />` unchanged.
 */
export async function PassPrediction() {
  const content = await fetchPassPredictionSection();
  return <PassPredictionView content={content} />;
}
