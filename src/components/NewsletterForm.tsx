"use client";

import React, { useEffect, useId, useRef, useState } from "react";

export function NewsletterForm() {
  const emailId = useId();
  const hintId = useId();
  const errorId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [email, setEmail] = useState("");
  const [hasInteracted, setHasInteracted] = useState(false);
  const [hasBlurred, setHasBlurred] = useState(false);
  const [isFallbackInvalid, setIsFallbackInvalid] = useState(false);
  const [isAriaInvalid, setIsAriaInvalid] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;

    const syncValidity = (announce: boolean) => {
      const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
      const invalidNow = supportsUserInvalid
        ? input.matches(":user-invalid")
        : (hasBlurred || input.dataset.submitted === "true") &&
          !input.validity.valid;

      setIsFallbackInvalid(!supportsUserInvalid && invalidNow);
      setIsAriaInvalid(invalidNow);

      if (announce && invalidNow) {
        setLiveAnnouncement("");
        setTimeout(() => {
          setLiveAnnouncement(
            "Email address: Enter an email address in the format you@example.com.",
          );
        }, 400);
      } else if (!invalidNow) {
        setLiveAnnouncement("");
      }
    };

    const onBlur = () => {
      setHasBlurred(true);
      if (hasInteracted) syncValidity(true);
    };

    const onInvalid = () => {
      input.dataset.submitted = "true";
      setHasInteracted(true);
      setHasBlurred(true);
      syncValidity(false);
    };

    input.addEventListener("blur", onBlur);
    input.addEventListener("invalid", onInvalid);
    return () => {
      input.removeEventListener("blur", onBlur);
      input.removeEventListener("invalid", onInvalid);
    };
  }, [hasBlurred, hasInteracted]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value;
    setEmail(next);
    setHasInteracted(true);
    e.target.setCustomValidity("");

    if (hasBlurred || e.target.dataset.submitted === "true") {
      const valid = e.target.validity.valid;
      const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
      setIsFallbackInvalid(!supportsUserInvalid && !valid);
      setIsAriaInvalid(!valid);
      if (valid) setLiveAnnouncement("");
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = inputRef.current;
    if (!input) return;

    if (!input.checkValidity()) {
      input.dataset.submitted = "true";
      setHasInteracted(true);
      setHasBlurred(true);
      setIsAriaInvalid(true);
      if (!CSS.supports("selector(:user-invalid)")) {
        setIsFallbackInvalid(true);
      }
      input.focus();
      return;
    }

    setSubmittedEmail(email.trim());
    setLiveAnnouncement(`Subscribed ${email.trim()} to the Sōlène Private Dispatch.`);
  };

  if (submittedEmail) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="p-6 sm:p-8 rounded-2xl bg-[#FFFDF9] border border-[rgba(23,21,19,0.14)] space-y-2"
      >
        <p className="font-specs text-xs uppercase tracking-[0.14em] text-[#2F6F44]">
          Dispatch Confirmed
        </p>
        <p className="font-editorial text-2xl text-[#171513]">
          Welcome to the Atelier Ledger.
        </p>
        <p className="text-sm text-[#524B43]">
          Private edition previews and showroom salon invitations will arrive at{" "}
          <span className="font-medium text-[#171513]">{submittedEmail}</span>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="solene-field flex flex-col">
        <label
          htmlFor={emailId}
          className="text-xs font-semibold uppercase tracking-[0.12em] text-[#171513] mb-1"
        >
          Email address <span aria-hidden="true">*</span>
        </label>
        <span id={hintId} className="text-xs text-[#6C645A] mb-2">
          Format: you@example.com
        </span>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            ref={inputRef}
            id={emailId}
            name="email"
            type="email"
            required
            value={email}
            onChange={handleChange}
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="send"
            placeholder="atelier@domain.com"
            aria-invalid={isAriaInvalid ? "true" : "false"}
            aria-describedby={isAriaInvalid ? `${hintId} ${errorId}` : hintId}
            data-error={errorId}
            className={`solene-input flex-1 px-4 rounded-full ${
              isFallbackInvalid ? "user-invalid-fallback" : ""
            }`}
          />

          <button
            type="submit"
            className="min-h-[48px] px-7 rounded-full bg-[#171513] text-[#F7F4EE] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#9B4426] transition-colors shrink-0 cursor-pointer"
          >
            Join Dispatch
          </button>
        </div>

        <div id={errorId} className="solene-error-msg">
          <span role="img" aria-label="Error">
            ⚠
          </span>
          <span>Enter an email address in the format you@example.com.</span>
        </div>
      </div>

      <div className="visually-hidden" aria-live="polite">
        {liveAnnouncement}
      </div>
    </form>
  );
}
