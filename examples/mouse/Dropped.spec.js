import { spec } from 'misclick';
import Dropped from './Dropped.svelte';

export default spec(Dropped, {
	invariants: { neverFound: ({ state }) => !state.found }
});
