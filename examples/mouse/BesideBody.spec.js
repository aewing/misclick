import { spec } from 'misclick';
import BesideBody from './BesideBody.svelte';

export default spec(BesideBody, { invariants: { neverTwice: ({ state }) => state.n < 2 } });
