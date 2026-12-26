"use client";
import { useState, useRef, type FormEvent } from "react";
import { LuDownload, LuArrowUpRight } from "react-icons/lu";
import { github, linkedin, email, resume } from "@/lib/projects";

const endpoint = "https://api.web3forms.com/submit";
// Public Web3Forms form identifier, also used by the no-JavaScript form.
const formId =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY ||
  "21721925-b331-42b3-80f7-d927604c2ff5";

export default function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const lastSent = useRef(0);
  function fail(reason: string) {
    setState("error");
    setMessage(reason);
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget,
      data = new FormData(form);
    const read = (name: string) => String(data.get(name) ?? "").trim();
    if (data.has("botcheck"))
      return fail("Submission blocked. Please use the email link.");
    const name = read("name"),
      address = read("email"),
      body = read("message");
    if (
      name.length < 2 ||
      name.length > 80 ||
      !/^\S+@[^\s@]+\.[^\s@]+$/.test(address) ||
      address.length > 254 ||
      body.length < 10 ||
      body.length > 2500
    )
      return fail(
        "Enter your name, a valid email and a message of 10–2,500 characters.",
      );
    if (Date.now() - lastSent.current < 30000)
      return fail("Please wait 30 seconds before sending another message.");
    data.set("name", name);
    data.set("email", address);
    data.set("message", body);
    setState("sending");
    setMessage("Sending…");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const result = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      if (!result.ok || (await result.json()).success !== true)
        throw Error("Unconfirmed");
      lastSent.current = Date.now();
      form.reset();
      setState("sent");
      setMessage("Message submitted. Thank you for getting in touch.");
    } catch {
      fail(
        "I couldn’t confirm delivery. Your message is still here. Please retry or email me directly.",
      );
    } finally {
      clearTimeout(timer);
    }
  }
  return (
    <section className="block" id="contact">
      <div className="wrap split">
        <div>
          <div className="overline">Contact</div>
          <h2>Get in touch</h2>
          <p>
            Based in Delhi, India. Available for fully remote engineering roles
            and paid internships.
          </p>
          <a className="direct" href={"mailto:" + email}>
            {email} <LuArrowUpRight />
          </a>
          <div className="actions">
            <a className="btn solid" download href={resume}>
              GenAI résumé <LuDownload />
            </a>
            <a
              className="btn"
              download="Arpita-Jaiswal-AI-ML.pdf"
              href="/resume.pdf"
            >
              AI/ML résumé <LuDownload />
            </a>
          </div>
          <div className="social">
            <a href={github}>
              GitHub <LuArrowUpRight />
            </a>
            <a href={linkedin}>
              LinkedIn <LuArrowUpRight />
            </a>
          </div>
        </div>
        <form action={endpoint} method="post" onSubmit={submit}>
          <input name="access_key" type="hidden" value={formId} />
          <input
            name="subject"
            type="hidden"
            value="Technical portfolio enquiry"
          />
          <input
            type="checkbox"
            name="botcheck"
            hidden
            tabIndex={-1}
            autoComplete="off"
            aria-label="Leave empty"
          />
          <fieldset disabled={state === "sending"}>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              autoComplete="name"
              required
              minLength={2}
              maxLength={80}
            />
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              autoComplete="email"
              maxLength={254}
              required
            />
            <label htmlFor="message">Message</label>
            <textarea
              name="message"
              id="message"
              minLength={10}
              maxLength={2500}
              required
              rows={4}
              placeholder="Tell me about the role or project…"
            />
            <button className="btn solid" type="submit">
              {state === "sending" ? "Sending…" : "Send message"}
              <LuArrowUpRight />
            </button>
          </fieldset>
          <p role="status" className={state}>
            {message}
          </p>
        </form>
      </div>
    </section>
  );
}
