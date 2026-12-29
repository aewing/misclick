import { spec } from 'misclick';
import Later from './Later.svelte';

export default spec(Later, {
	invariants: { limitFirst: ({ state }) => state.first !== 'steps' },
	never: ['keys']
});
