"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("john-varelix-cookie-consent");
    if (!consent) setShow(true);
  }, []);

  const handleAccept = () => {
    localStorage.setItem("john-varelix-cookie-consent", "necessary-only");
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-[80] mx-auto w-full px-4 pb-4 sm:left-auto sm:right-6 sm:max-w-md"
        >
          <div className="glass-panel flex flex-col gap-3 rounded-2xl p-4 shadow-xl sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-5 text-[var(--text-secondary)]">
              We use necessary cookies to keep your cart and browsing session working. No tracking or analytics cookies are used at this time. See our{" "}
              <Link href="/cookie-policy" className="link-underline font-medium text-[var(--accent)]">Cookie Policy</Link>.
            </p>
            <button onClick={handleAccept} className="btn-primary shrink-0 rounded-full px-5 py-2 text-sm">
              Got it
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
