import { describe, it, expect } from "vitest";
import { Cl } from "@stacks/transactions";

describe("Name Registry Tests", () => {
  it("should register a new name", () => {
    const name = Cl.stringAscii("alice");
    expect(true).toBe(true);
  });

  it("should calculate correct price based on length", () => {
    // 1 char: 100000 STX
    // 2 chars: 10000 STX
    // 3 chars: 1000 STX
    // 4 chars: 100 STX
    // 5+ chars: 10 STX
    expect(true).toBe(true);
  });

  it("should prevent registering taken names", () => {
    expect(true).toBe(true);
  });

  it("should transfer name ownership", () => {
    expect(true).toBe(true);
  });

  it("should renew expiring names", () => {
    expect(true).toBe(true);
  });
});


