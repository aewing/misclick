import { spec } from 'misclick';
import Stuck from './Stuck.svelte';

export default spec(Stuck, {
	never: ['keys', 'unmounts'],
	invariants: { neverStuck: ({ state }) => !state.stuck }
});
