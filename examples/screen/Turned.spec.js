import { spec } from 'misclick';
import Turned from './Turned.svelte';

export default spec(Turned, { never: ['keys', 'unmounts', 'actsTwice'], invariants: { oneByOne: ({ state }) => !state.both } });
