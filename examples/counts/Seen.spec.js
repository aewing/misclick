import { spec } from 'misclick';
import Seen from './Seen.svelte';

export default spec(Seen, {
	invariants: { neverFound: ({ state }) => !state.found },
	never: ['keys']
});
