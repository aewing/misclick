import { spec } from 'misclick';
import Tags from './Tags.svelte';

export default spec(Tags, {
	props: { tags: ['red', 'blue'] }
});
