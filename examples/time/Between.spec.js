import { spec } from 'misclick';
import Between from './Between.svelte';

export default spec(Between, {
	never: ['keys', 'unmounts'],
	invariants: { fine: ({ state }) => !state.bad }
});
