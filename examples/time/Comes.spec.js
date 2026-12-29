import { spec } from 'misclick';
import Comes from './Comes.svelte';

export default spec(Comes, {
	never: ['keys', 'unmounts'],
	invariants: { fine: ({ state }) => !state.late }
});
