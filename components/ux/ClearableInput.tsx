"use client";

import {
  forwardRef,
  useRef,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
} from "react";

export interface ClearableInputProps extends InputHTMLAttributes<HTMLInputElement> {
  onClear?: () => void;
  wrapperClassName?: string;
}

export const ClearableInput = forwardRef<HTMLInputElement, ClearableInputProps>(
  function ClearableInput({ onClear, wrapperClassName = "", ...props }, fwdRef) {
    const innerRef = useRef<HTMLInputElement | null>(null);
    const [inner, setInner] = useState(
      typeof props.defaultValue === "string" ? props.defaultValue : ""
    );
    const controlled = props.value !== undefined;
    const val = controlled ? String(props.value ?? "") : inner;

    const setRefs = (el: HTMLInputElement | null) => {
      innerRef.current = el;
      if (typeof fwdRef === "function") fwdRef(el);
      else if (fwdRef) (fwdRef as { current: HTMLInputElement | null }).current = el;
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      if (!controlled) setInner(e.target.value);
      props.onChange?.(e);
    };

    const clear = () => {
      const el = innerRef.current;
      if (!el) return;
      el.classList.add("ux-dissolve");
      window.setTimeout(() => {
        el.classList.remove("ux-dissolve");
        if (controlled) {
          const evt = { target: { value: "" } } as unknown as ChangeEvent<HTMLInputElement>;
          props.onChange?.(evt);
        } else {
          setInner("");
        }
        onClear?.();
        el.focus();
      }, 150);
    };

    return (
      <span className={`ux-clearwrap ${wrapperClassName}`}>
        <input ref={setRefs} {...props} value={controlled ? props.value : inner} onChange={handleChange} />
        {val.length > 0 ? (
          <button
            type="button"
            className="ux-clearbtn ux-clearbtn-on"
            aria-label={props["aria-label"] ? `Clear ${props["aria-label"]}` : "Clear text"}
            onClick={clear}
            tabIndex={0}
          >
            ×
          </button>
        ) : (
          <span className="ux-clearbtn" aria-hidden="true">
            ×
          </span>
        )}
      </span>
    );
  }
);
