import { spec } from 'misclick';
import First from './First.svelte';

export default spec(First, {
	invariants: { bothStay: ({ state }) => !state.lost },
	never: ['keys']
});
