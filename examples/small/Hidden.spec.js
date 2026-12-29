import { spec } from 'misclick';
import Hidden from './Hidden.svelte';

export default spec(Hidden, { invariants: { plays: ({ state }) => !state.paused } });
