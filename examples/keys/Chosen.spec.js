import { spec } from 'misclick';
import Chosen from './Chosen.svelte';

export default spec(Chosen, { invariants: { hasPrice: ({ state }) => state.price > 0 } });
