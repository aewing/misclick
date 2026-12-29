import { spec } from 'misclick';
import Groups from './Groups.svelte';

export default spec(Groups, {
	never: ['unmounts', 'hurries'],
	invariants: { neverOne: ({ state }) => state.shut !== 'b' }
});
