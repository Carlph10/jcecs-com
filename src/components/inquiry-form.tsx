import { useState } from "react";
import { sendInquiry } from "@/lib/inquiry";

/** Services named on the JC Enterprises site. Choosing one is optional. */
const inquiryServices = [
  "Luxury custom builds",
  "Remodeling and renovations",
  "Maintenance",
  "Dream bathroom",
] as const;

function RequiredMark() {
  return (
    <span className="required-mark" aria-hidden="true">
      *
    </span>
  );
}

export function InquiryForm({
  source,
  messageLabel = "Your message (optional)",
  messageRequired = false,
  showSubject = false,
  detailed = false,
}: {
  source: string;
  messageLabel?: string;
  messageRequired?: boolean;
  showSubject?: boolean;
  /** Homepage layout: first and last name, required phone, service checkboxes, optional note. */
  detailed?: boolean;
}) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "unconfigured" | "failed">("idle");

  if (state === "sent") {
    return <p className="thanks">Thank you. Carl and Cindy have your note and will be in touch.</p>;
  }

  if (state === "unconfigured") {
    return (
      <p className="thanks">
        Online messages are not connected to the office yet. Call{" "}
        <a href="tel:+14256437986">(425) 643-7986</a> and Carl or Cindy will take it from there.
      </p>
    );
  }

  return (
    <form
      className={detailed ? "contact contact-detailed" : "contact"}
      onSubmit={async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        let name = String(form.get("your-name") ?? "");
        let subject = String(form.get("your-subject") ?? "");
        let message = String(form.get("your-message") ?? "");
        if (detailed) {
          const first = String(form.get("first-name") ?? "").trim();
          const last = String(form.get("last-name") ?? "").trim();
          name = [first, last].filter(Boolean).join(" ");
          const services = form.getAll("services").map((value) => String(value));
          subject = services.length ? `Considering: ${services.join(", ")}` : "";
          const note = String(form.get("your-note") ?? "").trim();
          message = [services.length ? `Services: ${services.join(", ")}` : null, note ? `Anything else we should know: ${note}` : null]
            .filter((line) => line !== null)
            .join("\n\n");
        }
        setState("sending");
        try {
          const result = await sendInquiry({
            data: {
              name,
              email: String(form.get("your-email") ?? ""),
              phone: String(form.get("your-phone") ?? ""),
              subject,
              message,
              source,
            },
          });
          setState(result.ok ? "sent" : result.reason);
        } catch {
          setState("failed");
        }
      }}
    >
      {detailed ? (
        <div className="contact-names">
          <label>
            <span className="label-text">First name<RequiredMark /></span>
            <input name="first-name" required autoComplete="given-name" />
          </label>
          <label>
            <span className="label-text">Last name<RequiredMark /></span>
            <input name="last-name" required autoComplete="family-name" />
          </label>
        </div>
      ) : (
        <label>
          Your name
          <input name="your-name" required autoComplete="name" />
        </label>
      )}
      <label>
        {detailed ? <span className="label-text">Your email<RequiredMark /></span> : "Your email"}
        <input name="your-email" type="email" required autoComplete="email" />
      </label>
      <label>
        {detailed ? <span className="label-text">Phone<RequiredMark /></span> : "Phone (optional)"}
        <input name="your-phone" type="tel" required={detailed} autoComplete="tel" />
      </label>
      {showSubject && !detailed ? (
        <label>
          Subject
          <input name="your-subject" required />
        </label>
      ) : null}
      {detailed ? (
        <>
          <fieldset className="contact-services">
            <legend>What are you considering? (select all that apply)</legend>
            <div className="contact-options">
              {inquiryServices.map((service) => (
                <label key={service} className="contact-option">
                  <input
                    type="checkbox"
                    name="services"
                    value={service}
                  />
                  <span>{service}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label>
            Anything else we should know (optional)
            <textarea name="your-note" rows={4} />
          </label>
        </>
      ) : (
        <label>
          {messageLabel}
          <textarea name="your-message" rows={5} required={messageRequired} />
        </label>
      )}
      {state === "failed" ? (
        <p className="form-note">
          That note did not go through. Call <a href="tel:+14256437986">(425) 643-7986</a>.
        </p>
      ) : null}
      <button className="send" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending" : "Submit"}
      </button>
    </form>
  );
}
