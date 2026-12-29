import { spec } from 'misclick';
import Ids from './Ids.svelte';

export default spec(Ids, {
	invariants: { neverTwice: ({ state }) => !state.twice },
	never: ['keys']
});
