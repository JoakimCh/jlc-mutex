# JLC Mutex

A promise-based FIFO mutex for coordinating asynchronous code in a single JavaScript runtime.

```js
import {Mutex} from './mutex.js'

const mutex = new Mutex()
const key = await mutex.lock()
try {
  // Run the protected operation.
} finally {
  key.unlock()
}
```

Pass a timeout in milliseconds to `lock(timeout)` to limit the wait. Check `key.timedOut` before entering the protected section. A timed-out key has already cancelled its request. `mutex.allUnlockedPromise` waits for the current queue to drain.

Run `node --test mutex.test.js` for FIFO and cancellation regression tests. The package also exports the experimental `ConcurrencyController`.

MIT licensed.
