# sleep-cycle-calc

Plan sleep around 90-minute cycles: given a bedtime, get wake-up times;
given a wake-up time, get bedtimes. Includes a fall-asleep latency
(default 14 minutes). No network, no dependencies.

```js
import { wakeTimes, bedTimes, sleepDuration } from 'sleep-cycle-calc';
wakeTimes('23:00');
// [ { cycles: 4, wake: '05:14', ... },
//   { cycles: 5, wake: '06:44', recommended: true },
//   { cycles: 6, wake: '08:14', recommended: true } ]
bedTimes('07:00');        // 5 cycles -> bed '23:16'
sleepDuration('23:00', '07:00'); // { minutes: 480, hours: 8, fullCycles: 5 }
```

This is a rough planning aid, not medical advice.

## Test

```bash
npm test
```

## License

MIT
