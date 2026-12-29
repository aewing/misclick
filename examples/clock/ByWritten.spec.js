import { spec } from 'misclick';
import Fades from './Fades.svelte';

export default spec(Fades, {
	props: { how: 'written' },
	never: ['keys', 'unmounts'],
	invariants: { neverLate: ({ state }) => !state.late }
});
