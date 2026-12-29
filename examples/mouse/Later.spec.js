import { spec } from 'misclick';
import Later from './Later.svelte';

export default spec(Later, { never: ['keys'], invariants: { neverPaid: ({ state }) => !state.paid } });
