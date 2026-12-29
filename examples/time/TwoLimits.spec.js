import { spec } from 'misclick';
import TwoLimits from './TwoLimits.svelte';

export default spec(TwoLimits, { never: ['keys', 'unmounts', 'actsTwice'], invariants: { late: ({ state }) => !state.wrong } });
