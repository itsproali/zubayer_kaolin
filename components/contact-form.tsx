"use client";

import { useActionState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";
import { sendMessage, type ContactState } from "@/app/actions";

const field =
  "w-full rounded-2xl border border-line bg-white/[0.03] px-5 py-4 text-star placeholder:text-mist/60 outline-none transition focus:border-moon/60 focus:bg-white/[0.05]";

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, {
    status: "idle",
  });

  return (
    <AnimatePresence mode="wait">
      {state.status === "success" ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-start gap-4 rounded-3xl border border-moon/30 bg-moon/5 p-10"
        >
          <span className="grid size-12 place-items-center rounded-full bg-moon text-ink">
            <Check size={20} />
          </span>
          <p className="font-display text-3xl">Message sent — thank you!</p>
          <p className="text-mist">I&apos;ll get back to you as soon as I can.</p>
        </motion.div>
      ) : (
        <motion.form key="form" action={action} className="grid gap-4" exit={{ opacity: 0 }}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-xs uppercase tracking-widest text-mist">Name</span>
              <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
            </label>
            <label className="grid gap-2">
              <span className="text-xs uppercase tracking-widest text-mist">Email</span>
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className={field}
              />
            </label>
          </div>
          <label className="grid gap-2">
            <span className="text-xs uppercase tracking-widest text-mist">Message</span>
            <textarea
              name="message"
              required
              rows={6}
              placeholder="Tell me about your project, feature or question…"
              className={`${field} resize-none`}
            />
          </label>
          <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          {state.status === "error" && (
            <p role="alert" className="text-sm text-red-300">
              {state.message}
            </p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="group mt-2 inline-flex w-fit items-center gap-3 rounded-full bg-star px-7 py-4 font-medium text-ink transition hover:bg-moon disabled:opacity-60"
          >
            {pending ? "Sending…" : "Send message"}
            {pending ? (
              <LoaderCircle size={18} className="animate-spin" />
            ) : (
              <ArrowUpRight size={18} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            )}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
