import { spec } from 'misclick';
import Layers from './Layers.svelte';

export default spec(Layers, { never: ['keys', 'unmounts', 'actsTwice'], invariants: { never: ({ state }) => state.n < 1 } });
