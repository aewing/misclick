import { spec } from 'misclick';
import Hidden from './Hidden.svelte';

export default spec(Hidden, { never: ['keys', 'unmounts'], invariants: { once: ({ state }) => state.n < 2 } });
