import SectionHeading from "./SectionHeading";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "../styles/Contact.css";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      })
      .then(() => {
        setStatus("success");
        formRef.current.reset();
      })
      .catch((error) => {
        console.log("EmailJS error:", error);
        setStatus("error");
      });
  };

  return (
    <section id="contact" className="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Let's Build Something Together"
      />

      <p className="contact-text">
        I am open to software engineering and full-stack developer roles. If you
        have an opportunity or just want to say hi, feel free to reach out.
      </p>

      <div className="contact-cards">
        <a href="mailto:adityacpatil25@gmail.com" className="contact-card">
          <h3>Email</h3>
          <p>adityacpatil25@gmail.com</p>
        </a>

        <a href="tel:+919356884986" className="contact-card">
          <h3>Phone</h3>
          <p>+91 93568 84986</p>
        </a>

        <a
          href="https://linkedin.com/in/aditya-patil-90101b395"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <h3>LinkedIn</h3>
          <p>aditya-patil-90101b395</p>
        </a>

        <a
          href="https://github.com/adityacpatil25"
          target="_blank"
          rel="noreferrer"
          className="contact-card"
        >
          <h3>GitHub</h3>
          <p>adityacpatil25</p>
        </a>
      </div>

      <form ref={formRef} onSubmit={sendEmail} className="contact-form">
        <h3>Send me a message</h3>

        <input type="text" name="name" placeholder="Your name" required />
        <input type="email" name="email" placeholder="Your email" required />
        <textarea
          name="message"
          rows="5"
          placeholder="Your message"
          required
        ></textarea>

        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>

        {status === "success" && (
          <p className="form-success">Message sent! I will reply soon.</p>
        )}
        {status === "error" && (
          <p className="form-error">
            Something went wrong. Please email me directly instead.
          </p>
        )}
      </form>
    </section>
  );
}

export default Contact;
