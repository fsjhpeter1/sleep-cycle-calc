import test from 'node:test'; import assert from 'node:assert/strict';
import {wakeTimes,bedTimes,sleepDuration} from '../src/index.js';
test('wake times from 23:00 bedtime',()=>{const r=wakeTimes('23:00');assert.equal(r.find(x=>x.cycles===5).wake,'06:44');assert.equal(r.find(x=>x.cycles===6).wake,'08:14');});
test('bedtimes for 07:00 wake',()=>{const r=bedTimes('07:00');assert.equal(r.find(x=>x.cycles===5).bed,'23:16');});
test('recommended cycles flagged',()=>assert.equal(wakeTimes('23:00').find(x=>x.cycles===4).recommended,false));
test('duration across midnight',()=>{const r=sleepDuration('23:00','07:00');assert.equal(r.minutes,480);assert.equal(r.hours,8);});
test('invalid time throws',()=>assert.throws(()=>wakeTimes('25:00'),RangeError));
