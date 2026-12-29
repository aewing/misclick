import { spec } from 'misclick';
import NearlyDue from './NearlyDue.svelte';

export default spec(NearlyDue, {
	never: ['keys', 'unmounts', 'actsTwice'],
	invariants: { ready: ({ state }) => !state.tooSoon }
});
