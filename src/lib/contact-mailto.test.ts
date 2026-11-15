import { describe, expect, it } from "vitest";
import { contactMailto } from "./contact-mailto";

describe("contactMailto", () => {
  it("encodes the visitor's details into a prepared email", () => {
    const values = new FormData();
    values.set("email", "ana@example.com");
    values.set("message", "Hola!\n¿Hablamos?");
    const url = contactMailto("owner@example.com", "Contacto", "Correo", values);
    const [address, query] = url.split("?");
    const params = new URLSearchParams(query);
    expect(address).toBe("mailto:owner@example.com");
    expect(params.get("subject")).toBe("Contacto");
    expect(params.get("body")).toBe("Correo: ana@example.com\n\nHola!\n¿Hablamos?");
  });
});
