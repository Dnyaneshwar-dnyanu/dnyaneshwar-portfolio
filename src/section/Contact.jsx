import { ArrowUpRight, Download } from "lucide-react";
import ContactForm from "../components/ContactForm";
import { email, profiles } from "../data/Profile.data";
import "./Contact.css";

export default function Contact() {
  return (
    <section id="contact" className="block-section contact" aria-labelledby="contact-title">
      <div className="wrap">
        <p className="eyebrow meta">Have a project in mind?</p>
        <div className="contact-grid">
          <div>
            <h2 id="contact-title" className="display">Let's build<br/>something<br/>great<span className="accent">.</span></h2>
            <a className="email" data-cursor="Email" href={"mailto:" + email}>
              {email}<ArrowUpRight />
            </a>
          </div>
          <ContactForm />
        </div>
        <div className="socials" id="activity">
          {profiles.map(([name, url]) => (
            <a key={name} className="text-link" href={url} target="_blank" rel="noopener noreferrer">
              {name} <ArrowUpRight />
            </a>
          ))}
          <a className="text-link" href="/resume.pdf" download="Dnyaneshwar-Bhajantri-Resume.pdf">
            Download resume <Download />
          </a>
        </div>
      </div>
    </section>
  );
}
