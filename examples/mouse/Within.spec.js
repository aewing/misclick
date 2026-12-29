import { spec } from 'misclick';
import Within from './Within.svelte';

export default spec(Within, {
	invariants: { neverPaid: ({ state }) => !state.paid },
	never: ['keys', 'unmounts']
});
