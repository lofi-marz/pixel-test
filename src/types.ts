import { LoginMutation } from "./gql/graphql";

type Success<T = undefined> = T extends undefined
  ? { success: true }
  : { success: true; data: T };
type Failure = { success: false; error: string };

export type Result<T = undefined> = Success<T> | Failure;
export type AsyncResult<T = undefined> = Promise<Result<T>>;
export type Payload<T> = NonNullable<T[keyof Omit<T, "__typename">]>;

export type ActionResult<T> = Promise<Result<Payload<T>>>;
