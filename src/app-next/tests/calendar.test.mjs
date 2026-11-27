import { test } from 'node:test';
import assert from 'node:assert/strict';
import { weekDays } from '../src/lib/calendar.ts';

test('la semana comienza el lunes y cruza correctamente de mes', () => {
  assert.deepEqual(weekDays('2025-05-31'), ['2025-05-26', '2025-05-27', '2025-05-28', '2025-05-29', '2025-05-30', '2025-05-31', '2025-06-01']);
});
