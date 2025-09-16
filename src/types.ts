import { LoginMutation } from "./gql/graphql";

type Success<T> = { success: true; data: T };
type Failure = { success: false; error: string };

export type Result<T> = Success<T> | Failure;

export type Payload<T> = NonNullable<T[keyof Omit<T, "__typename">]>;

export type ActionResult<T> = Promise<Result<Payload<T>>>;
