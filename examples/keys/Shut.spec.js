import { spec } from 'misclick';
import Shut from './Shut.svelte';

export default spec(Shut, {
	never: ['keys', 'unmounts'],
	invariants: { fine: ({ state }) => !state.bad }
});
