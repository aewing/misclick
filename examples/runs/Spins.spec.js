import { spec } from 'misclick';
import Spins from './Spins.svelte';

export default spec(Spins, {
	invariants: { neverDone: ({ state }) => !state.done },
	never: ['keys', 'unmounts']
});
