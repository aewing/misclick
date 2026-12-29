import { spec } from 'misclick';
import Empty from './Empty.svelte';

export default spec(Empty, { never: ['unmounts', 'keys'], invariants: { neverAll: ({ state }) => state.next < 7 } });
