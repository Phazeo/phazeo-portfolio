import { AnimatePresence, motion } from "motion/react";
import { type FormEvent, type ReactNode, useId, useState } from "react";

import { profileAssetUrl } from "#kit";
import { FooterBar } from "../components/Footer";
import { Header } from "../components/Header";
import { EASE, Magnetic } from "../components/ui";
import { PROFILE } from "../data/content";

const PHOTO = profileAssetUrl("sowmipriya-rajendiran", "profile-photo.jpg");

const FIELDS = [
  { id: "name", label: "What's your name?", placeholder: "Jane Doe *", required: true },
  {
    id: "email",
    label: "How can I reach you back?",
    placeholder: "Your email or LinkedIn *",
    required: true,
  },
  {
    id: "org",
    label: "What's the name of your company?",
    placeholder: "Acme Inc.",
    required: false,
  },
  {
    id: "topic",
    label: "What are you looking for?",
    placeholder: "Full-stack role, AI/ML engineer, freelance project…",
    required: false,
  },
  {
    id: "message",
    label: "Your message",
    placeholder: "Hello Sowmipriya, I'd love to talk about… *",
    required: true,
    multiline: true,
  },
] as const;

type FieldId = (typeof FIELDS)[number]["id"];
type Status = "idle" | "copied" | "manual";

/**
 * Contact page in the style of a classic studio "start a project" page: big
 * statement, numbered questions and a round send button.
 *
 * There is deliberately no email or phone anywhere. Sending composes the
 * message, copies it to the clipboard and opens LinkedIn so the visitor can
 * paste it into a message there. If the clipboard is blocked the message is
 * shown on screen to copy by hand.
 */
export function ContactPage() {
  const [values, setValues] = useState<Record<FieldId, string>>({
    name: "",
    email: "",
    org: "",
    topic: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [composed, setComposed] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = [
      `Hi Sowmipriya, I'm ${values.name.trim()}${values.org.trim() ? ` from ${values.org.trim()}` : ""}.`,
      values.topic.trim() ? `I'm looking for: ${values.topic.trim()}.` : "",
      "",
      values.message.trim(),
      "",
      `You can reach me at: ${values.email.trim()}`,
    ]
      .filter((line, i, all) => line !== "" || (all[i - 1] ?? "") !== "")
      .join("\n");
    setComposed(text);
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
      window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
    } catch {
      setStatus("manual");
    }
  };

  return (
    <div className="min-h-svh bg-(--sr-dark) text-white">
      <Header tone="dark" />
      <main className="px-5 pt-40 pb-8 md:px-12 md:pt-52">
        <div className="mx-auto max-w-6xl">
          {/* Statement + portrait */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.2 }}
            className="grid gap-10 md:grid-cols-[1fr_260px] md:items-center"
          >
            <h1 className="sr-display text-5xl md:text-7xl lg:text-[5.5rem]">
              <span className="flex items-center gap-4">
                <motion.img
                  src={PHOTO}
                  alt=""
                  className="h-14 w-14 shrink-0 rounded-full object-cover md:hidden"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: false }}
                  transition={{ type: "spring", stiffness: 200, damping: 16 }}
                />
                Let's build
              </span>
              something together
            </h1>
            <div className="hidden md:block">
              <motion.img
                src={PHOTO}
                alt={`${PROFILE.firstName} ${PROFILE.lastName}`}
                className="h-24 w-24 rounded-full object-cover"
                initial={{ scale: 0, rotate: -20 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: false }}
                transition={{ type: "spring", stiffness: 200, damping: 16 }}
              />
              <motion.svg
                className="mt-16 h-6 w-6 text-white"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                initial={{ x: -10, y: -10, opacity: 0 }}
                whileInView={{ x: 0, y: 0, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
              >
                <path
                  d="M6 6l12 12M18 8v10H8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>
            </div>
          </motion.div>

          <div className="mt-16 grid gap-16 md:mt-20 md:grid-cols-[1fr_260px]">
            {/* Numbered form */}
            <form onSubmit={onSubmit} className="relative">
              {FIELDS.map((field, i) => (
                <Field
                  key={field.id}
                  index={i}
                  label={field.label}
                  placeholder={field.placeholder}
                  required={field.required}
                  multiline={"multiline" in field && field.multiline}
                  value={values[field.id]}
                  onChange={(v) => setValues((prev) => ({ ...prev, [field.id]: v }))}
                />
              ))}

              <div className="relative h-px bg-white/15">
                <div className="absolute top-1/2 right-6 -translate-y-1/2 md:right-16">
                  <Magnetic strength={0.45}>
                    <button
                      type="submit"
                      className="group relative grid h-36 w-36 place-items-center overflow-hidden rounded-full bg-(--sr-blue) text-base font-medium text-white md:h-44 md:w-44 md:text-lg"
                    >
                      <span className="absolute inset-0 translate-y-full rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
                      <span className="relative transition-colors duration-300 group-hover:text-(--sr-dark)">
                        Send it!
                      </span>
                    </button>
                  </Magnetic>
                </div>
              </div>

              <div className="h-28 md:h-36" />

              <AnimatePresence>
                {status !== "idle" && (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    role="status"
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
                  >
                    {status === "copied" ? (
                      <p className="text-white/80">
                        <span className="font-medium text-white">Your message is copied.</span>{" "}
                        LinkedIn has opened in a new tab: press <em>Message</em> on my profile and
                        paste it in. Thank you!{" "}
                        <a
                          href={PROFILE.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white underline underline-offset-4"
                        >
                          Open LinkedIn again
                        </a>
                      </p>
                    ) : (
                      <>
                        <p className="text-white/80">
                          Copy your message below, then send it to me on{" "}
                          <a
                            href={PROFILE.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white underline underline-offset-4"
                          >
                            LinkedIn
                          </a>
                          .
                        </p>
                        <textarea
                          readOnly
                          value={composed}
                          aria-label="Your composed message"
                          className="mt-4 h-40 w-full rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-white/90"
                          onFocus={(e) => e.currentTarget.select()}
                        />
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>

            {/* Details column */}
            <aside className="space-y-12 text-[15px]">
              <Detail title="Connect">
                <DetailLink href={PROFILE.linkedin}>LinkedIn</DetailLink>
                <DetailLink href={PROFILE.github}>GitHub</DetailLink>
              </Detail>
              <Detail title="Based in">
                <p>{PROFILE.location}</p>
                <p className="text-white/50">Open to on-site, hybrid & remote</p>
              </Detail>
              <Detail title="Open to">
                <p>Full-stack engineering</p>
                <p>AI / ML engineering</p>
                <p>Freelance projects</p>
              </Detail>
            </aside>
          </div>

          <div className="border-t border-white/10 pt-2">
            <FooterBar />
          </div>
        </div>
      </main>
    </div>
  );
}

function Field({
  index,
  label,
  placeholder,
  required,
  multiline,
  value,
  onChange,
}: {
  index: number;
  label: string;
  placeholder: string;
  required: boolean;
  multiline: boolean;
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  const [focused, setFocused] = useState(false);
  const common = {
    id,
    value,
    required,
    placeholder,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    className:
      "mt-3 w-full resize-none bg-transparent text-lg text-white placeholder:text-white/30 focus:outline-none md:text-xl",
  };
  return (
    <motion.div
      className="relative grid grid-cols-[48px_1fr] border-t border-white/15 py-10 md:grid-cols-[72px_1fr] md:py-12"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.4 }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      {/* Focus line that draws across the top border. */}
      <motion.span
        aria-hidden="true"
        className="absolute -top-px left-0 h-px w-full origin-left bg-white"
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.6, ease: EASE }}
      />
      <span className="pt-1.5 text-xs text-white/40">{String(index + 1).padStart(2, "0")}</span>
      <div>
        <label htmlFor={id} className="text-xl text-white md:text-2xl">
          {label}
        </label>
        {multiline ? (
          <textarea {...common} rows={4} onChange={(e) => onChange(e.target.value)} />
        ) : (
          <input {...common} type="text" onChange={(e) => onChange(e.target.value)} />
        )}
      </div>
    </motion.div>
  );
}

function Detail({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-4 text-[10px] tracking-[0.18em] text-white/40 uppercase">{title}</p>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function DetailLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="sr-underline block w-fit text-white"
    >
      {children}
    </a>
  );
}
