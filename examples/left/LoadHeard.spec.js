import { spec } from 'misclick';
import LoadHeard from './LoadHeard.svelte';

export default spec(LoadHeard, { never: ['keys', 'unmounts'], invariants: { neverLate: ({ state }) => !state.late } });
