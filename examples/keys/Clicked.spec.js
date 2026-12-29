import { spec } from 'misclick';
import Clicked from './Clicked.svelte';

export default spec(Clicked, { invariants: { neverTwice: ({ state }) => !state.twice } });
