import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const source = new URL('../js/puzzle-engine.js', import.meta.url);
const sandbox = {};
runInNewContext(readFileSync(source, 'utf8'), sandbox, { filename: 'puzzle-engine.js' });
const { solve } = sandbox.DS.engine;

// Порядок клеток: 0 1 / 2 3. Ожидаемые ответы выписаны вручную.
function board(rulesA = [], rulesB = []) {
  return {
    size: 2,
    rooms: [{ id: 'room', cells: [0, 1, 2, 3] }],
    objects: [],
    suspects: [{ id: 'a', rules: rulesA }, { id: 'b', rules: rulesB }],
    generalClues: []
  };
}

const topA = { type: 'ROW', subject: 'a', value: 0 };
const topB = { type: 'ROW', subject: 'b', value: 0 };
const leftA = { type: 'COLUMN', subject: 'a', value: 0 };

const cases = [
  { title: '0 решений: оба персонажа в верхнем ряду', input: board([topA], [topB]), expected: [] },
  { title: '1 решение: А в верхней левой клетке', input: board([topA, leftA]), expected: ['0:3'] },
  { title: '2 решения: А в любой клетке верхнего ряда', input: board([topA]), expected: ['0:3', '1:2'] }
];

for (const { title, input, expected } of cases) {
  test(title, () => {
    // Ищем до трёх решений: остановка на двух не должна скрыть лишний ответ.
    const result = solve(input, 3);
    assert.equal(result.truncated, false);
    assert.equal(result.count, expected.length);
    const actual = Array.from(result.solutions, ({ a, b }) => `${a}:${b}`).sort();
    assert.deepEqual(actual, expected);
  });
}
