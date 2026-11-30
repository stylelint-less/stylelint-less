import assert from 'node:assert/strict';
import { test } from 'node:test';
import stylelint from 'stylelint';
import config from './index.js';

/**
 * @param {string} code
 */
async function lint(code) {
  const { results } = await stylelint.lint({ code, config });
  return results[0].warnings;
}

test('does not report Less operations as invalid values (#159)', async () => {
  const warnings = await lint(`@variable: 2px;

a {
  line-height: 1 - @variable * 2;
  margin: -@variable;
  padding: (@variable / 2) @variable + 4px;
  width: ~'calc(100% - @{variable})';
}
`);

  assert.deepEqual(
    warnings.filter((warning) => warning.rule === 'value-no-invalid'),
    [],
  );
});
