import { leadsTo, settles, spec } from 'misclick';
import Answered from './Answered.svelte';

export default spec(Answered, {
	props: { save: settles({ ok: [1], error: ['offline'] }) },
	never: ['keys'],
	// Nothing says that the parent ever answers.
	temporal: { busyEnds: leadsTo(({ state }) => state.busy, ({ state }) => !state.busy) }
});
