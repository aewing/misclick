import { spec } from 'misclick';
import Checked from './Checked.svelte';

export default spec(Checked, {
	invariants: { neverPaid: ({ state }) => !state.paid },
	never: ['keys', 'unmounts']
});
