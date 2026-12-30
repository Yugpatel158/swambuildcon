import { FiAlertCircle } from "react-icons/fi";

/** Labelled form control with inline error; `as` picks input, textarea or select */
export default function Field({ id, label, error, optional = false, as = "input", className = "", children, ...props }) {
  const Control = as;
  const errorId = `${id}-error`;
  return (
    <div className={`lx-field ${error ? "has-error" : ""} ${className}`}>
      <label htmlFor={id} className="lx-field-label">
        <span>{label}</span>
        {optional && <span className="lx-field-optional">Optional</span>}
      </label>
      <Control
        id={id}
        className="lx-field-control"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...props}
      >
        {children}
      </Control>
      {error && (
        <p id={errorId} role="alert" className="lx-field-error">
          <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
