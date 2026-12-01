"use client";

export default function ConfirmSubmit({ message, className, children }) {
  return <button type="submit" className={className} onClick={event => { if (!window.confirm(message)) event.preventDefault(); }}>{children}</button>;
}
