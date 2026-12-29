import { spec } from 'misclick';
import Slower from './Slower.svelte';

export default spec(Slower, {
	never: ['keys', 'unmounts'],
	invariants: { fine: ({ state }) => !state.slower }
});
