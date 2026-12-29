import { spec } from 'misclick';
import Message from './Message.svelte';

export default spec(Message, {
	invariants: { neverLate: ({ state }) => !state.late },
	never: ['keys']
});
