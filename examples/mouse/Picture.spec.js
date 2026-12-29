import { spec } from 'misclick';
import Picture from './Picture.svelte';

export default spec(Picture, {
	props: { file: 'https://example.com/a.png' },
	never: ['keys'],
	invariants: { oneOrNone: ({ state }) => state.n < 2 }
});
