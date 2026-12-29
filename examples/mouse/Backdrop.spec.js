import { spec } from 'misclick';
import Backdrop from './Backdrop.svelte';

export default spec(Backdrop, { invariants: { neverLost: ({ state }) => state.open || !state.unsaved } });
