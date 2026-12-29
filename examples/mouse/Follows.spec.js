import { spec } from 'misclick';
import Follows from './Follows.svelte';

export default spec(Follows, {
	never: ['keys', 'unmounts'],
	invariants: { fine: ({ state }) => state.clicked === '' }
});
