import { test } from "vitest";

test("test should run normally", () => {
  throw new Error("Intentional failure");
});

test("second test should also run", () => {
  console.log("second test executed");
});
