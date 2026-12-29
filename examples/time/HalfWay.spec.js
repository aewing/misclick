import { spec } from 'misclick';
import HalfWay from './HalfWay.svelte';

export default spec(HalfWay, { never: ['keys', 'unmounts', 'actsTwice'], invariants: { whole: ({ state }) => !state.half } });
