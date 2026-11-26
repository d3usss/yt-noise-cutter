import { ERRORS, ErrorsKey } from "../consts/errors";

type LogOpts = {
  key: ErrorsKey;
  err?: unknown;
  extra?: Record<string, unknown>;
};

/**
 * Logs a standardized error message and any optional error details.
 *
 * @param options - Error key, optional original error, and optional additional context.
 * @param options.key - Key used to look up the message in `ERRORS`.
 * @param options.err - Original error or thrown value to log.
 * @param options.extra - Additional structured information relevant to the error.
 */
export function handleError({ key, err, extra }: LogOpts): void {
  const prefix = `[YT Noise Cutter] ${key}:`;
  console.error(prefix, ERRORS[key]);

  if (extra) console.error(prefix, "extra:", extra);
  if (err instanceof Error) console.error(prefix, "stack:", err.stack);
  else if (err !== undefined) console.error(prefix, "raw:", err);
}
