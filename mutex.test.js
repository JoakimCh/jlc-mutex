import assert from 'node:assert/strict'
import {test} from 'node:test'
import {Mutex} from './mutex.js'

test('grants the mutex in FIFO order', async () => {
  const mutex = new Mutex()
  const first = await mutex.lock()
  const queued = mutex.lock()
  assert.equal(mutex.key, first)
  assert.equal(mutex.locked, 2)
  first.unlock()
  const second = await queued
  assert.equal(mutex.key, second)
  second.unlock()
  await mutex.allUnlockedPromise
  assert.equal(mutex.locked, 0)
})

test('a timed out waiter cannot unlock the mutex for a later waiter', async () => {
  const mutex = new Mutex()
  const first = await mutex.lock()
  const cancelling = mutex.lock(10)
  let acquired = false
  const queued = mutex.lock().then(key => {
    acquired = true
    return key
  })
  assert.equal((await cancelling).timedOut, true)
  assert.equal(mutex.key, first)
  assert.equal(acquired, false)
  first.unlock()
  const second = await queued
  assert.equal(mutex.key, second)
  second.unlock()
})
