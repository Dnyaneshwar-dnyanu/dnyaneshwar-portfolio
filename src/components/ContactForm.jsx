import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function ContactForm() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  const sending = useRef(false);

  async function submit(event) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const name = values.get("name").trim();
    const email = values.get("email").trim();
    const message = values.get("message").trim();
    if (!name || !message) {
      setStatus("Please enter your name and a message.");
      form.elements.namedItem(!name ? "name" : "message").focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("Please enter a valid email address.");
      form.elements.email.focus();
      return;
    }
    sending.current = true;
    setPending(true);
    setStatus("Sending…");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
        signal: AbortSignal.timeout(20000),
      });
      if (response.status === 404 || !response.headers.get("content-type")?.includes("application/json")) {
        setStatus("The contact form is unavailable on this server. Please use the email link.");
        return;
      }
      const result = await response.json();
      if (!response.ok || !result.success) {
        if (response.status === 400) setStatus(result.error || "Please check the form fields.");
        else if (response.status === 503) setStatus("Email delivery isn’t configured. Please use the email link.");
        else setStatus("The email service couldn’t send your message. Please try again or use the email link.");
        return;
      }
      form.reset();
      setStatus("Message sent. Thanks for getting in touch!");
    } catch (error) {
      setStatus(error.name === "TimeoutError"
        ? "Delivery could not be confirmed in time. Your message is still here."
        : "Couldn’t reach the contact service. Check your connection and try again.");
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  return (
    <form className="contact-form" method="post" action="/api/contact" onSubmit={submit} aria-label="Send a message">
      <label>Your name<input name="name" autoComplete="name" maxLength="100" required readOnly={pending} /></label>
      <label>Email address<input name="email" autoComplete="email" type="email" maxLength="100" required readOnly={pending} /></label>
      <label>Message<textarea name="message" rows="4" maxLength="5000" required readOnly={pending} /></label>
      <button type="submit" className="pill primary" disabled={pending}>Send message <ArrowUpRight /></button>
      <p role="status">{status}</p>
    </form>
  );
}
