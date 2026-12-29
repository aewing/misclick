import { spec } from 'misclick';
import LayersTurned from './LayersTurned.svelte';

export default spec(LayersTurned, {
	never: ['keys', 'unmounts', 'actsTwice'],
	invariants: { never: ({ state }) => state.n < 1 }
});
