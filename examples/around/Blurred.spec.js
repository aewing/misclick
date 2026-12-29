import { spec } from 'misclick';
import Blurred from './Blurred.svelte';

export default spec(Blurred, { invariants: { insideWhatIsThere: ({ state }) => state.there || !state.inside } });
