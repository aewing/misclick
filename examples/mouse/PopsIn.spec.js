import { spec } from 'misclick';
import PopsIn from './PopsIn.svelte';

export default spec(PopsIn, { never: ['keys', 'unmounts', 'actsTwice'], invariants: { never: ({ state }) => !state.deleted } });
