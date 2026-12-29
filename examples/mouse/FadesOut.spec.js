import { spec } from 'misclick';
import FadesOut from './FadesOut.svelte';

export default spec(FadesOut, { never: ['keys', 'unmounts', 'actsTwice'], invariants: { inTime: ({ state }) => !state.late } });
