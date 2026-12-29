import { spec } from 'misclick';
import Covered from './Covered.svelte';

export default spec(Covered, { invariants: { neverClicked: ({ state }) => state.first + state.second === 0 } });
