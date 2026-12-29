import { spec } from 'misclick';
import FromStart from './FromStart.svelte';

export default spec(FromStart, { never: ['keys', 'unmounts', 'actsTwice'], invariants: { apart: ({ state }) => !state.wrong } });
