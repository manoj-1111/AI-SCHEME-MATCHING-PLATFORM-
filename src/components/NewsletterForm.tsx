"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubscribed(true);
        alert("Thank you! You've subscribed to UdyamSetu scheme alerts.");
      }}
      className="flex flex-col sm:flex-row gap-3"
    >
      <input
        type="email"
        required
        placeholder="Enter your email address"
        className="flex-1 rounded-[14px] border border-white/20 bg-transparent px-5 py-3.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#B9FF66]"
      />
      <button
        type="submit"
        className="rounded-[14px] bg-[#B9FF66] px-6 py-3.5 text-sm font-bold text-[#191A23] transition hover:bg-white active:scale-95 whitespace-nowrap shadow-[0px_3px_0px_#FFFFFF/20]"
      >
        {subscribed ? "Subscribed ✓" : "Subscribe to alerts"}
      </button>
    </form>
  );
}
