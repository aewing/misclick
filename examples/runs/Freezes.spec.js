import { spec } from 'misclick';
import Freezes from './Freezes.svelte';

export default spec(Freezes, {
	invariants: { neverDone: ({ state }) => !state.done },
	never: ['keys', 'unmounts']
});
