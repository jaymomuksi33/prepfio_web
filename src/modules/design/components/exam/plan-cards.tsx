import type { LivePlan } from '@/modules/catalog/types';
import { cardPrice } from '../../lib/format';

/** The plans on sale in the app, as the design shows them. */
export function PlanCards({ plans }: { plans: readonly LivePlan[] }) {
  // The design singles out the middle of its three plans.
  const singled = plans.length === 3 ? 1 : -1;

  return (
    <div className="plans">
      {plans.map((plan, index) => (
        <article key={plan.name} className={index === singled ? 'preferred' : undefined}>
          {index === singled ? <div className="popular">Recommended</div> : null}
          <h3>{plan.name}</h3>
          {plan.description ? <p>{plan.description}</p> : null}
          <div className="price">{cardPrice(plan.price)}</div>
          <small>{plan.interval} of access</small>
          <a className={index === singled ? 'btn' : 'btn secondary'} href={plan.checkout_url}>Choose {plan.name}</a>
        </article>
      ))}
    </div>
  );
}
