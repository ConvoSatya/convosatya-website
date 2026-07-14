"use client";

import { motion } from "motion/react";
import { EASE } from "./chrome";

/* ---------------------------------------------------------------------------
 * Closing section. Sits at the very end of the landing story, after the
 * products are revealed. It states, in plain language, what ConvoSatya is
 * for and exactly how the apps use your Google account data. This is also
 * the explanation app-verification reviewers look for on the home page.
 * ------------------------------------------------------------------------- */
export default function PurposeSection({ reduce }: { reduce: boolean | null }) {
  return (
    <section
      id="what-we-do"
      className="relative overflow-hidden px-6 pb-28 pt-8 sm:px-8"
    >
      <div className="relative mx-auto max-w-3xl text-center">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-600"
        >
          What ConvoSatya does
        </motion.p>

        <motion.h2
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          className="mt-4 text-balance text-3xl font-semibold leading-[1.15] tracking-tight text-stone-900 sm:text-[2.6rem]"
        >
          AI products that make digital life safer, and keep you in control of
          your data.
        </motion.h2>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
          className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-stone-600"
        >
          ConvoSatya builds AI apps that protect people in their conversations
          and help them create, without ever taking control of their data.
        </motion.p>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        className="relative mx-auto mt-12 max-w-2xl rounded-2xl border border-stone-200/80 bg-stone-50 p-7 text-left"
      >
        <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">
          How we use your Google data
        </h3>
        <p className="mt-3 text-[15px] leading-7 text-stone-600">
          We use <strong>Google Sign-In</strong> only to identify your account:
          your name and email. When you choose to connect Google Drive, we use
          the{" "}
          <code className="rounded bg-stone-200/70 px-1.5 py-0.5 text-[13px] text-stone-700">
            drive.file
          </code>{" "}
          permission, which lets our apps access only the files they create in
          your Drive, such as your reports, posts, and backups. We never read,
          change, or delete any other files in your Drive, and your files stay
          in your account, not on our servers.
        </p>
        <a
          href="/privacy"
          className="mt-4 inline-flex items-center text-sm font-semibold text-teal-700 underline-offset-4 hover:underline"
        >
          Read our Privacy Policy
        </a>
      </motion.div>
    </section>
  );
}
