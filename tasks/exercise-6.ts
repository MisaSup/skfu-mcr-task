export function swap<T, U>(v1: T, v2: U): [U, T] {
  return [v2, v1];
}