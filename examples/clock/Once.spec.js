import { returns, spec } from 'misclick';
import Once from './Once.svelte';

export default spec(Once, {
	props: { send: returns(true) },
	ghost: { sent: 0 },
	on: { 'send.called': (ghost) => void ghost.sent++ },
	invariants: { sentOnce: ({ ghost }) => ghost.sent <= 1 }
});
