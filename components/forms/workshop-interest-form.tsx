"use client";

import { useState } from "react";
import FormField from "@/components/forms/form-field";

type FormState = "idle" | "loading" | "success" | "error";

export default function WorkshopInterestForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | undefined>(
    undefined
  );

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ): Promise<void> {
    event.preventDefault();

    if (!email.trim()) {
      setErrorMessage("Please enter your email address.");
      return;
    }

    setState("loading");
    setErrorMessage(undefined);

    try {
      const response = await fetch("/api/workshop-interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setState("success");
    } catch {
      setState("error");
      setErrorMessage(
        "Something went wrong. Please try again or email us directly."
      );
    }
  }

  if (state === "success") {
    return (
      <div
        className="bg-surface border-aqua-text rounded-[var(--radius-lg)] border px-6 py-5"
        role="status"
        aria-live="polite"
      >
        <p className="text-ink font-medium">You&apos;re on the list.</p>
        <p className="text-body mt-1 text-sm">We&apos;ll reach out when registration opens.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <FormField
        label="Your email"
        htmlFor="workshop-email"
        required
        error={errorMessage}
      >
        <input
          id="workshop-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          disabled={state === "loading"}
          autoComplete="email"
          className="bg-bg border-line text-ink placeholder:text-mute focus:border-aqua-text rounded-[var(--radius-md)] border px-4 py-3 text-base transition-colors disabled:opacity-50"
        />
      </FormField>

      <button
        type="submit"
        disabled={state === "loading"}
        className="bg-aqua text-night self-start rounded-[var(--radius-md)] px-6 py-3 text-sm font-semibold transition-colors hover:bg-[#a6dfe1] disabled:opacity-60"
      >
        {state === "loading" ? "Sending..." : "Notify me"}
      </button>
    </form>
  );
}
