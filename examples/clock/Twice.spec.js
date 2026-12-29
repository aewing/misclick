import { returns, spec } from 'misclick';
import Twice from './Twice.svelte';

export default spec(Twice, {
	props: { send: returns(true) },
	ghost: { sent: 0 },
	on: { 'send.called': (ghost) => void ghost.sent++ },
	invariants: { sentOnce: ({ ghost }) => ghost.sent <= 1 }
});
