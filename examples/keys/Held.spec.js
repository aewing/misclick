import { spec } from 'misclick';
import Held from './Held.svelte';

export default spec(Held, { presses: ['F2'], never: ['clicks'], invariants: { neverAgain: ({ state }) => !state.again } });
