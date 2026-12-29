import { spec } from 'misclick';
import Measures from './Measures.svelte';

export default spec(Measures, {
	never: ['keys', 'unmounts'],
	invariants: { fresh: ({ state }) => state.first === state.now }
});
