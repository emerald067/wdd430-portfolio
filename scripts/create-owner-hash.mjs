import bcrypt from "bcryptjs";
import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";

const rl = readline.createInterface({
  input: stdin,
  output: stdout,
});

try {
  const password = await rl.question("Enter your owner password: ");

  if (password.length < 8) {
    throw new Error("Password must be at least 8 characters.");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  console.log("\nPassword hash:\n");
  console.log(passwordHash);
} finally {
  rl.close();
}