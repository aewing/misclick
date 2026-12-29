import { spec } from 'misclick';
import Unread from './Unread.svelte';

export default spec(Unread, {
	never: ['keys', 'unmounts']
});
