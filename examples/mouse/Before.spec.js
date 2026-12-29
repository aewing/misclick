import { spec } from 'misclick';
import Before from './Before.svelte';

export default spec(Before, { invariants: { neverClicked: ({ state }) => !state.clicked } });
