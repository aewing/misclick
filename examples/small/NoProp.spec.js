import { returns, spec } from 'misclick';
import Once from '../clock/Once.svelte';

export default spec(Once, { props: { sent: returns(true) } });
