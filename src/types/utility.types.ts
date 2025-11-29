/**
 * Utility Types
 * Advanced TypeScript utility types and helpers
 */

import type { JSX } from 'react';

import { Nullable, Optional, DeepPartial } from '@/models/common.model';

// Re-export from common model for external use
export type { Nullable, Optional, DeepPartial } from '@/models/common.model';

// ============================================
// Primitive Type Utilities
// ============================================

/**
 * Maybe type (null or undefined)
 */
export type Maybe<T> = T | null | undefined;

/**
 * Non-nullable type
 */
export type NonNullable<T> = T extends null | undefined ? never : T;

/**
 * Primitive types
 */
export type Primitive = string | number | boolean | bigint | symbol | null | undefined;

/**
 * Falsy values
 */
export type Falsy = false | 0 | '' | null | undefined;

/**
 * Nullish values
 */
export type Nullish = null | undefined;

// ============================================
// Object Type Utilities
// ============================================

/**
 * Deep required - makes all properties required recursively
 */
export type DeepRequired<T> = T extends object
  ? {
      [P in keyof T]-?: DeepRequired<T[P]>;
    }
  : T;

/**
 * Deep readonly - makes all properties readonly recursively
 */
export type DeepReadonly<T> = T extends object
  ? {
      readonly [P in keyof T]: DeepReadonly<T[P]>;
    }
  : T;

/**
 * Mutable - removes readonly from all properties
 */
export type Mutable<T> = {
  -readonly [P in keyof T]: T[P];
};

/**
 * Deep mutable - removes readonly recursively
 */
export type DeepMutable<T> = T extends object
  ? {
      -readonly [P in keyof T]: DeepMutable<T[P]>;
    }
  : T;

/**
 * Partial by keys - makes specific keys optional
 */
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Required by keys - makes specific keys required
 */
export type RequiredBy<T, K extends keyof T> = T & Required<Pick<T, K>>;

/**
 * Readonly by keys - makes specific keys readonly
 */
export type ReadonlyBy<T, K extends keyof T> = Omit<T, K> & Readonly<Pick<T, K>>;

/**
 * Writable keys - get all writable keys from type
 */
export type WritableKeys<T> = {
  [P in keyof T]-?: IfEquals<{ [Q in P]: T[P] }, { -readonly [Q in P]: T[P] }, P>;
}[keyof T];

/**
 * Readonly keys - get all readonly keys from type
 */
export type ReadonlyKeys<T> = {
  [P in keyof T]-?: IfEquals<{ [Q in P]: T[P] }, { -readonly [Q in P]: T[P] }, never, P>;
}[keyof T];

// ============================================
// String Type Utilities
// ============================================

/**
 * String literal union
 */
export type StringLiteral<T> = T extends string ? (string extends T ? never : T) : never;

/**
 * Uppercase string
 */
export type UppercaseString<S extends string> = Uppercase<S>;

/**
 * Lowercase string
 */
export type LowercaseString<S extends string> = Lowercase<S>;

/**
 * Capitalize string
 */
export type CapitalizeString<S extends string> = Capitalize<S>;

/**
 * Uncapitalize string
 */
export type UncapitalizeString<S extends string> = Uncapitalize<S>;

/**
 * String join
 */
export type Join<T extends readonly string[], D extends string> = T extends readonly []
  ? ''
  : T extends readonly [infer F]
    ? F
    : T extends readonly [infer F, ...infer R]
      ? F extends string
        ? `${F}${D}${Join<Extract<R, readonly string[]>, D>}`
        : never
      : string;

/**
 * Split string
 */
export type Split<S extends string, D extends string> = string extends S
  ? string[]
  : S extends ''
    ? []
    : S extends `${infer T}${D}${infer U}`
      ? [T, ...Split<U, D>]
      : [S];

// ============================================
// Array/Tuple Type Utilities
// ============================================

/**
 * Array element type
 */
export type ArrayElement<T> = T extends readonly (infer U)[] ? U : never;

/**
 * Tuple to union
 */
export type TupleToUnion<T extends readonly any[]> = T[number];

/**
 * First element of tuple
 */
export type Head<T extends readonly any[]> = T extends readonly [infer H, ...any[]] ? H : never;

/**
 * Last element of tuple
 */
export type Last<T extends readonly any[]> = T extends readonly [...any[], infer L] ? L : never;

/**
 * Tail of tuple (all except first)
 */
export type Tail<T extends readonly any[]> = T extends readonly [any, ...infer R] ? R : [];

/**
 * Length of tuple
 */
export type Length<T extends readonly any[]> = T['length'];

/**
 * Has tail (non-empty array)
 */
export type HasTail<T extends readonly any[]> = T extends readonly [] ? false : true;

// ============================================
// Function Type Utilities
// ============================================

/**
 * Function arguments
 */
export type Arguments<T> = T extends (...args: infer A) => any ? A : never;

/**
 * Function return type
 */
export type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

/**
 * Async function return type
 */
export type AsyncReturnType<T extends (...args: any) => Promise<any>> = T extends (
  ...args: any
) => Promise<infer R>
  ? R
  : never;

/**
 * Constructor parameters
 */
export type ConstructorParameters<T extends new (...args: any) => any> = T extends new (
  ...args: infer P
) => any
  ? P
  : never;

/**
 * Instance type
 */
export type InstanceType<T extends new (...args: any) => any> = T extends new (
  ...args: any
) => infer R
  ? R
  : never;

/**
 * Promisify function
 */
export type Promisify<T> = T extends (...args: infer A) => infer R
  ? (...args: A) => Promise<R>
  : never;

// ============================================
// Union Type Utilities
// ============================================

/**
 * Union to intersection
 */
export type UnionToIntersection<U> = (U extends any ? (k: U) => void : never) extends (
  k: infer I,
) => void
  ? I
  : never;

/**
 * Union to tuple
 */
export type UnionToTuple<T> =
  UnionToIntersection<T extends any ? () => T : never> extends () => infer R
    ? [...UnionToTuple<Exclude<T, R>>, R]
    : [];

/**
 * Exclude null and undefined from union
 */
export type NonNullableUnion<T> = T extends null | undefined ? never : T;

// ============================================
// Conditional Type Utilities
// ============================================

/**
 * If equals helper
 */
export type IfEquals<X, Y, A = X, B = never> =
  (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y ? 1 : 2 ? A : B;

/**
 * If any
 */
export type IfAny<T, Y, N> = 0 extends 1 & T ? Y : N;

/**
 * If never
 */
export type IfNever<T, Y, N> = [T] extends [never] ? Y : N;

/**
 * If unknown
 */
export type IfUnknown<T, Y, N> = unknown extends T ? Y : N;

/**
 * Is any
 */
export type IsAny<T> = IfAny<T, true, false>;

/**
 * Is never
 */
export type IsNever<T> = IfNever<T, true, false>;

/**
 * Is unknown
 */
export type IsUnknown<T> = IfUnknown<T, true, false>;

// ============================================
// Key/Value Type Utilities
// ============================================

/**
 * Object keys as string literal union
 */
export type Keys<T> = keyof T;

/**
 * Object values as union
 */
export type Values<T> = T[keyof T];

/**
 * Get value by key with default
 */
export type GetValue<T, K extends keyof any, D = undefined> = K extends keyof T ? T[K] : D;

/**
 * Key-value pair
 */
export type Entry<T> = {
  [K in keyof T]: [K, T[K]];
}[keyof T];

/**
 * Entries to object
 */
export type FromEntries<T extends readonly [string, any][]> = {
  [K in T[number] as K[0]]: K[1];
};

// ============================================
// Pattern Matching Types
// ============================================

/**
 * Match pattern
 */
export type Match<T, Cases extends Record<string, any>> = T extends keyof Cases
  ? Cases[T]
  : Cases['_'] extends undefined
    ? never
    : Cases['_'];

/**
 * Exhaustive check
 */
export type Exhaustive<T> = T extends never ? true : false;

// ============================================
// Branded Types
// ============================================

/**
 * Brand type
 */
export type Brand<T, B> = T & { __brand: B };

/**
 * Branded string examples
 */
export type UUID = Brand<string, 'UUID'>;
export type Email = Brand<string, 'Email'>;
export type URL = Brand<string, 'URL'>;
export type DateString = Brand<string, 'DateString'>;
export type JSONString = Brand<string, 'JSONString'>;

/**
 * Branded number examples
 */
export type PositiveNumber = Brand<number, 'PositiveNumber'>;
export type Integer = Brand<number, 'Integer'>;
export type Percentage = Brand<number, 'Percentage'>;

// ============================================
// Validation Types
// ============================================

/**
 * Validation result
 */
export type ValidationResult<T> = { success: true; data: T } | { success: false; error: string };

/**
 * Validator function
 */
export type Validator<T> = (value: unknown) => ValidationResult<T>;

/**
 * Type predicate
 */
export type TypePredicate<T> = (value: unknown) => value is T;

// ============================================
// JSON Types
// ============================================

/**
 * JSON primitive
 */
export type JSONPrimitive = string | number | boolean | null;

/**
 * JSON object
 */
export type JSONObject = { [key: string]: JSONValue };

/**
 * JSON array
 */
export type JSONArray = JSONValue[];

/**
 * JSON value
 */
export type JSONValue = JSONPrimitive | JSONObject | JSONArray;

// ============================================
// React Specific Utilities
// ============================================

/**
 * Props with ref
 */
export type PropsWithRef<P, T> = P & { ref?: React.Ref<T> };

/**
 * HTML props
 */
export type HTMLProps<T> = React.HTMLAttributes<T>;

/**
 * Component props
 */
export type ComponentProps<T> = T extends React.ComponentType<infer P> ? P : never;

/**
 * Intrinsic element props
 */
export type IntrinsicElementProps<T extends keyof JSX.IntrinsicElements> = JSX.IntrinsicElements[T];
