import { spec } from 'misclick';
import Sooner from './Sooner.svelte';

export default spec(Sooner, {
	never: ['keys', 'unmounts', 'hurries'],
	invariants: { neverTwice: ({ state }) => !state.twice }
});
