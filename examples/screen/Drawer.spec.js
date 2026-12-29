import { spec } from 'misclick';
import Drawer from './Drawer.svelte';

export default spec(Drawer, {
	never: ['keys', 'unmounts'],
	invariants: { canClose: ({ state }) => !(state.open && state.wide) }
});
