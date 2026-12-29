import { spec } from 'misclick';
import Chance from './Chance.svelte';

export default spec(Chance, {
	invariants: { neverLost: ({ state }) => !state.lost },
	never: ['keys']
});
