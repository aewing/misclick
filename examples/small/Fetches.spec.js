import { spec } from 'misclick';
import Fetches from './Fetches.svelte';

export default spec(Fetches, { invariants: { short: ({ state }) => state.text.length < 5 } });
