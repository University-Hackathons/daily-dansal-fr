import { describe, expect, it } from "vitest";
import { loginSchema, registerSchema } from "./auth";

describe("loginSchema", () => {
  it("accepts a Sri Lankan mobile with spaces and normalises it", () => {
    const result = loginSchema.parse({ phone: "077 123 4567", password: "x", role: "donor" });
    expect(result.phone).toBe("0771234567");
  });

  it("rejects a bad number and a missing role with i18n keys", () => {
    const result = loginSchema.safeParse({ phone: "12345", password: "", role: "" });
    expect(result.success).toBe(false);
    const messages = result.error?.issues.map((i) => i.message) ?? [];
    expect(messages).toContain("auth.errors.phone");
    expect(messages).toContain("auth.errors.passwordRequired");
    expect(messages).toContain("auth.errors.role");
  });
});

describe("registerSchema", () => {
  const valid = {
    name: "Test Person",
    phone: "0711234567",
    email: "",
    password: "longenough",
    role: "volunteer",
  };

  it("allows an empty email", () => {
    expect(registerSchema.safeParse(valid).success).toBe(true);
  });

  it("needs 8+ character passwords and a valid email when given", () => {
    const result = registerSchema.safeParse({ ...valid, email: "nope", password: "short" });
    const messages = result.error?.issues.map((i) => i.message) ?? [];
    expect(messages).toContain("auth.errors.email");
    expect(messages).toContain("auth.errors.passwordShort");
  });
});
