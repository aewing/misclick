import { spec } from 'misclick';
import DrawerStays from './DrawerStays.svelte';

export default spec(DrawerStays, {
	never: ['keys', 'unmounts'],
	invariants: { canClose: ({ state }) => !(state.open && state.wide) }
});
