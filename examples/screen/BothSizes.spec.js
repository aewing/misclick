import { spec } from 'misclick';
import BothSizes from './BothSizes.svelte';

export default spec(BothSizes, {
	never: ['keys', 'unmounts'],
	invariants: { hasMenu: ({ state }) => state.folded || state.wide }
});
