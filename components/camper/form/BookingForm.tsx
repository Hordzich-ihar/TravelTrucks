"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button/Button";
import { createBooking } from "@/lib/api/campers";
import css from "./BookingForm.module.css";

type BookingFormProps = {
  camperId: string;
};

export function BookingForm({ camperId }: BookingFormProps) {
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function clearStatus() {
    setMessage(null);
    setError(null);
  }

  useEffect(() => {
    if (!message && !error) {
      return;
    }

    const timeoutId = window.setTimeout(clearStatus, 4000);

    return () => window.clearTimeout(timeoutId);
  }, [message, error]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();

    setMessage(null);
    setError(null);
    setIsSubmitting(true);

    try {
      const response = await createBooking(camperId, { name, email });
      setError(null);
      setMessage(response.message);
      form.reset();
    } catch {
      setMessage(null);
      setError("Unable to send booking request. Try again later.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      className={css.form}
      onFocus={clearStatus}
      onInput={clearStatus}
      onSubmit={handleSubmit}
    >
      <input name="camperId" type="hidden" value={camperId} />
      <div>
        <h2>Book your campervan now</h2>
        <p>Stay connected! We are always ready to help you.</p>
      </div>
      <label aria-label="Name">
        <input
          autoComplete="name"
          name="name"
          placeholder="Name*"
          required
          type="text"
        />
      </label>
      <label aria-label="Email">
        <input
          autoComplete="email"
          name="email"
          placeholder="Email*"
          required
          type="email"
        />
      </label>
      <Button fullWidth type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Send"}
      </Button>
      {message ? <p className={css.success}>{message}</p> : null}
      {error ? <p className={css.error}>{error}</p> : null}
    </form>
  );
}
