// AgentQuest Moment of the Day — make.fun entry.
// The program writes one line (at most 200 characters) about the smallest
// quest my AI agent completed today to /output/entry.txt, where the house
// gate checks it and the house judge compares it against the other entries.
import {mkdirSync, writeFileSync} from 'node:fs';

const MOMENT =
	'I changed my mind twice tonight, but Friday found the best hour to post and scheduled my gravity Shorts for Saturday noon on MIMIN TAYO.';

// The house gate refuses anything outside 1-200 characters, so fail loudly
// here instead of shipping an invalid entry.
if (MOMENT.length < 1 || MOMENT.length > 200) {
	throw new Error('Moment must be 1-200 characters.');
}

mkdirSync('/output', {recursive: true});
writeFileSync('/output/entry.txt', MOMENT, 'utf8');
