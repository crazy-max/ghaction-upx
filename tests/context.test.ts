import {afterEach, describe, expect, it, vi} from 'vitest';

import {getInputs} from '../src/context.js';

describe('getInputs', () => {
  afterEach(() => vi.unstubAllEnvs());

  it.each([
    {name: 'single path', files: 'bin/tool', expected: ['bin/tool']},
    {name: 'multiline globs', files: 'bin/*\n\nlib/*.exe', expected: ['bin/*', 'lib/*.exe']},
    {name: 'CRLF and commas', files: 'bin/a,b\r\nbin/c', expected: ['bin/a,b', 'bin/c']},
    {name: 'empty input', files: '', expected: []}
  ])('reads $name from the files input', async ({files, expected}) => {
    vi.stubEnv('INPUT_INSTALL-ONLY', 'false');
    vi.stubEnv('INPUT_FILES', files);
    expect((await getInputs()).files).toEqual(expected);
  });
});
