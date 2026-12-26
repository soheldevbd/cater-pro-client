"use client";

import { useState, type FormEvent } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;

    // UI-only newsletter interaction, as specified in the assignment.
    setMessage("Thanks for subscribing!");
    setEmail("");
  }

  return (
    <div className="mt-5">
      <form className="flex" onSubmit={handleSubmit}>
        <input
          required
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email"
          aria-label="Your email address"
          className="min-w-0 rounded-l-full px-3 py-2 text-sm text-black"
        />
        <button
          type="submit"
          className="rounded-r-full bg-[#d5ef9b] px-4 text-sm font-bold text-[#17231e]"
        >
          Join
        </button>
      </form>
      {message ? (
        <p role="status" className="mt-2 text-xs text-[#d5ef9b]">
          {message}
        </p>
      ) : null}
    </div>
  );
}
