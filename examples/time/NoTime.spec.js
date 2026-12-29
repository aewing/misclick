import { spec } from 'misclick';
import NoTime from './NoTime.svelte';

export default spec(NoTime, { never: ['keys', 'unmounts', 'actsTwice'], invariants: { quick: ({ state }) => !state.slow } });
