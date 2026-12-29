import { spec } from 'misclick';
import Loses from './Loses.svelte';

export default spec(Loses, {
	invariants: { neverPaid: ({ state }) => !state.paid },
	never: ['keys', 'unmounts']
});
