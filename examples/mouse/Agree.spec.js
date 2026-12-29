import { spec } from 'misclick';
import Agree from './Agree.svelte';

export default spec(Agree, { invariants: { neverTold: ({ state }) => state.told === 0 } });
