import { spec } from 'misclick';
import Uncovered from './Uncovered.svelte';

export default spec(Uncovered, { never: ['keys', 'unmounts', 'actsTwice'], invariants: { never: ({ state }) => state.n < 1 } });
