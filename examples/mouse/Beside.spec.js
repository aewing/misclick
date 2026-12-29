import { spec } from 'misclick';
import Beside from './Beside.svelte';

export default spec(Beside, { never: ['unmounts', 'keys'], invariants: { neverAll: ({ state }) => state.next < 5 } });
