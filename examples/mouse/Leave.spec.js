import { spec } from 'misclick';
import Leave from './Leave.svelte';

export default spec(Leave, {
	invariants: { neverFound: ({ state }) => !state.found }
});
