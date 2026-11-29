import { useRef, useState } from "react";
import { Icon } from "./Icons";
import "./contact.css";

export default function ContactDialog({ dialogRef, email, labels, closeLabel }) {
  const [feedback, setFeedback] = useState("");
  const inputRef = useRef(null);
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback(labels.copied);
    } catch {
      inputRef.current.focus();
      inputRef.current.select();
      setFeedback(labels.manual);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="contact-dialog"
      aria-labelledby="contact-heading"
      onClose={() => setFeedback("")}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const rect = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          )
            dialogRef.current.close();
        }
      }}
    >
      <div className="contact-dialog-head">
        <h2 id="contact-heading">{labels.title}</h2>
        <button
          type="button"
          className="dialog-close"
          aria-label={closeLabel}
          onClick={() => dialogRef.current.close()}
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <label className="contact-address-label" htmlFor="contact-address">
        {labels.email}
      </label>
      <div className="contact-address">
        <input
          id="contact-address"
          ref={inputRef}
          type="text"
          value={email}
          readOnly
          onFocus={(event) => event.target.select()}
        />
        <button className="button button-primary" type="button" onClick={copyAddress}>
          {labels.copy}
        </button>
      </div>
      <p className="copy-feedback" role="status">
        {feedback}
      </p>
      <div className="contact-options">
        <a
          className="text-link"
          href={"https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(email)}
          target="_blank"
          rel="noreferrer"
        >
          <Icon name="external" className="icon" />
          {labels.gmail}
        </a>
        <a className="text-link" href={"mailto:" + email}>
          <Icon name="email" className="icon" />
          {labels.app}
        </a>
      </div>
    </dialog>
  );
}
