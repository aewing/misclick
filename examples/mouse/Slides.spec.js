import { spec } from 'misclick';
import Slides from './Slides.svelte';

export default spec(Slides, {
	invariants: { neverPaid: ({ state }) => !state.paid },
	never: ['keys', 'unmounts']
});
