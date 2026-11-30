# Preservation and release preparation

Priority correctness issue: waiter timeout can disrupt queue ownership. Add regression tests for timeout, cancellation and lock ordering before release.

This branch is a preparation checkpoint, not a release. The existing default branch is unchanged. Dropbox remains the original source archive; full local parity and runtime validation are not yet established. Preserve existing licensing and avoid private data, credentials and third-party assets.
