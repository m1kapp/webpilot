// 자정 넘겨 찍힌 전날 기록이 다음날 카드에 붙은 경우(2026-12-15 실측 모양): 진짜 근무를 골라야 한다.
import assert from 'node:assert/strict';
import { cardsToByDay, parseCardInOut, realShift } from '../src/core/attendance.mjs';

const card = '12.15 (화) IN 00:07:02 OUT 23:34:50 구분 업무';
const shift = realShift(['', '00:07:02 ~ 00:07:09', '10:01:27 ~ 23:34:50', '10:01:27 ~ 20:00:00'], parseCardInOut(card).inH);
assert.ok(Math.abs(shift.inH - 10.024) < 0.01 && Math.abs(shift.outH - 23.58) < 0.01, JSON.stringify(shift));
assert.equal(cardsToByDay({ 15: card }, { 15: shift })[15].inH, shift.inH);
// 기록이 하나뿐이면 그것을 쓴다. 자정을 넘긴 퇴근은 24를 더한다. 기록이 없으면 null.
assert.ok(realShift(['09:00:00 ~ 01:30:00'], 9).outH === 25.5);
assert.equal(realShift(['', 'abc'], 9), null);
console.log('✅ 자정 넘긴 기록 보정');
