"use client";

import { useState } from "react";
import { subscribeToNewsletter } from "@/app/actions/subscribe";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setErrorMessage("");

    const result = await subscribeToNewsletter(email);

    if (result.success) {
      setStatus("success");
      setEmail("");
    } else {
      setStatus("error");
      setErrorMessage(result.error || "Failed to subscribe. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="flex items-center justify-center p-1.5 bg-white/10 backdrop-blur-md border border-rubicon-teal-accent/30 rounded-full max-w-[480px] mx-auto shadow-2xl py-3 px-6">
        <span className="text-white font-medium">Thanks for subscribing! Keep an eye on your inbox.</span>
      </div>
    );
  }

  return (
    <div className="max-w-[480px] mx-auto">
      <form
        onSubmit={handleSubmit}
        className="flex items-center p-1.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-full shadow-2xl"
      >
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your work email"
          required
          disabled={status === "loading"}
          className="flex-1 bg-transparent px-6 py-3 text-[15px] text-white placeholder:text-white/30 focus:outline-none disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="bg-white text-rubicon-teal hover:bg-white/90 font-medium text-[14px] px-8 py-3.5 rounded-full transition-colors shadow-sm disabled:opacity-50 flex items-center justify-center min-w-[120px]"
        >
          {status === "loading" ? (
            <svg className="animate-spin h-5 w-5 text-rubicon-teal" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            "Subscribe"
          )}
        </button>
      </form>
      {status === "error" && (
        <p className="text-red-400 text-sm mt-3 text-center">{errorMessage}</p>
      )}
    </div>
  );
}
