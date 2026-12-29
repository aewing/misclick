import { spec } from 'misclick';
import Sorted from './Sorted.svelte';

export default spec(Sorted, {
	never: ['keys', 'unmounts'],
	invariants: { fine: ({ state }) => state.got === '' }
});
