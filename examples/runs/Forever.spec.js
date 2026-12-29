import { spec } from 'misclick';
import Forever from './Forever.svelte';

export default spec(Forever, {
	invariants: { soon: ({ state }) => state.first !== 'forever' },
	never: ['keys', 'unmounts', 'clicks']
});
