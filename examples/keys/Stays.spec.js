import { spec } from 'misclick';
import Stays from './Stays.svelte';

export default spec(Stays, {
	invariants: { neverShut: ({ state }) => !state.shut }
});
