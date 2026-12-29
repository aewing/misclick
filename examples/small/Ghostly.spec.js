import { returns, spec } from 'misclick';
import Once from '../clock/Once.svelte';

export default spec(Once, {
	props: { send: returns(true) },
	ghost: { sent: 0 },
	invariants: { sentOnce: ({ ghost }) => !(ghost.snet > 1) }
});
