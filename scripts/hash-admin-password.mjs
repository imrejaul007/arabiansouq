#!/usr/bin/env node
import { randomBytes, scrypt } from "node:crypto";
import { Writable } from "node:stream";
import { createInterface } from "node:readline/promises";

// Passwords are read only from stdin, never argv or environment variables.
if (process.argv.length > 2) {
  process.stderr.write(
    "Do not pass a password as an argument. Run this script and enter it at the hidden prompt.\n",
  );
  process.exit(1);
}

async function readPassword() {
  if (process.stdin.isTTY) {
    process.stderr.write(
      "Admin password (at least 14 characters; input hidden): ",
    );
    const output = new Writable({
      write(_chunk, _encoding, callback) {
        callback();
      },
    });
    const readline = createInterface({
      input: process.stdin,
      output,
      terminal: true,
    });
    try {
      return await readline.question("");
    } finally {
      readline.close();
      process.stderr.write("\n");
    }
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of process.stdin) {
    size += chunk.length;
    if (size > 1026) throw new Error("Password input is too long.");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks)
    .toString("utf8")
    .replace(/\r?\n$/, "");
}

try {
  const password = await readPassword();
  if (
    Array.from(password).length < 14 ||
    Buffer.byteLength(password, "utf8") > 1024 ||
    /[\r\n\u0000]/.test(password)
  )
    throw new Error(
      "Use a password of at least 14 characters and at most 1,024 bytes, with no newlines.",
    );
  const salt = randomBytes(16);
  const key = await new Promise((resolve, reject) =>
    scrypt(
      password,
      salt,
      64,
      { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 },
      (error, derived) => (error ? reject(error) : resolve(derived)),
    ),
  );
  process.stdout.write(`${salt.toString("hex")}:${key.toString("hex")}\n`);
} catch (error) {
  process.stderr.write(
    `${error instanceof Error ? error.message : "Could not create the password hash."}\n`,
  );
  process.exitCode = 1;
}
