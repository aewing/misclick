import { spec } from 'misclick';
import Bars from './Bars.svelte';

export default spec(Bars, {
	invariants: { zero: ({ state }) => state.n === 0 },
	never: ['keys', 'unmounts']
});
