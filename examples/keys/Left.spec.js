import { spec } from 'misclick';
import Left from './Left.svelte';

export default spec(Left, { types: ['ab'], invariants: { neverWrong: ({ state }) => !state.wrong } });
