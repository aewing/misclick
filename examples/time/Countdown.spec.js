import { spec } from 'misclick';
import Countdown from './Countdown.svelte';

export default spec(Countdown, { never: ['keys', 'unmounts', 'actsTwice'], invariants: { inTime: ({ state }) => !state.early } });
