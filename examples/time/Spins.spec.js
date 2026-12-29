import { spec } from 'misclick';
import Spins from './Spins.svelte';

export default spec(Spins, {
	never: ['interrupts'],
	invariants: { neverClicked: ({ state }) => !state.clicked }
});
