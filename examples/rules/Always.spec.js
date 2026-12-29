import { always, spec } from 'misclick';
import Counts from './Counts.svelte';

export default spec(Counts, {
	temporal: { small: always(({ state }) => state.n < 2) },
	never: ['keys', 'unmounts']
});
