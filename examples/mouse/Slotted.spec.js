import { spec } from 'misclick';
import Slotted from './Slotted.svelte';

export default spec(Slotted, {
	never: ['keys', 'unmounts'],
	invariants: { fine: ({ state }) => !state.outer }
});
