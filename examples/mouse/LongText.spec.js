import { spec } from 'misclick';
import LongText from './LongText.svelte';

// The text sticks out of its element, over the button.
export default spec(LongText, {
	never: ['keys', 'unmounts'],
	invariants: { movesFirst: ({ state }) => !(state.entered && !state.moved) }
});
