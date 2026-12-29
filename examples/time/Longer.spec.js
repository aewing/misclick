import { spec } from 'misclick';
import Longer from './Longer.svelte';

export default spec(Longer, {
	never: ['keys', 'unmounts'],
	invariants: { neverOver: ({ state }) => state.said !== 'finished' }
});
