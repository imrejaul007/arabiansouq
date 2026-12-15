/** Only for idempotent editorial SELECTs. Never retry a checkout or other write. */
export async function readWithReconnect<T>(read: () => Promise<T>): Promise<T> {
  const started = Date.now();
  try {
    return await read();
  } catch (error) {
    const code = error instanceof Error && "code" in error ? error.code : null;
    const connectionLost =
      error instanceof Error &&
      (["ECONNRESET", "EPIPE", "08006", "57P01", "57P03"].includes(
        String(code),
      ) ||
        /^Connection terminated (unexpectedly|due to connection timeout)/i.test(
          error.message,
        ));
    // Avoid a second long wait on an exhausted pool.
    if (!connectionLost || Date.now() - started > 2500) throw error;
    console.warn("Retrying a disconnected public editorial read");
    await new Promise((resolve) =>
      setTimeout(resolve, 100 + Math.floor(Math.random() * 150)),
    );
    return read();
  }
}
