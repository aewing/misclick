import { spec } from 'misclick';
import HoverMenu from './HoverMenu.svelte';

export default spec(HoverMenu, { never: ['keys', 'unmounts', 'actsTwice'], invariants: { never: ({ state }) => state.n < 1 } });
