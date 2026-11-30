import { type Ref, watchEffect } from "vue";

import { awaitLast } from "./awaitLast";

export function asyncComputed<T>(f: () => MaybePromise<T>): {
  current: Ref<T | undefined>;
  pending: Ref<boolean>;
  invalidate: () => void;
  stop(): void;
};

export function asyncComputed<T>(
  f: () => MaybePromise<T>,
  initial: T,
  onChange?: (newValue: T) => void,
): { current: Ref<T>; pending: Ref<boolean>; invalidate: () => void; stop(): void };

export function asyncComputed<T>(f: () => MaybePromise<T>, initial?: T, onChange?: (newValue: T) => void) {
  const { next, last, pending } = awaitLast(f, {
    initial,
    onComplete: onChange,
  });
  const stop = watchEffect(<() => void>next, { flush: "post" });

  return {
    current: last,
    pending,
    invalidate: next,
    stop,
  };
}
