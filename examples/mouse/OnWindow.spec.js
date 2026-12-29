import { spec } from 'misclick';
import OnWindow from './OnWindow.svelte';

export default spec(OnWindow, { invariants: { neverClicked: ({ state }) => !state.clicked } });
