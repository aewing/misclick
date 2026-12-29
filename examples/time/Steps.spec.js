import { spec } from 'misclick';
import Steps from './Steps.svelte';

export default spec(Steps, {
	invariants: { neverEarly: ({ state }) => !state.early },
	never: ['keys']
});
