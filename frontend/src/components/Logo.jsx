import { Link } from "react-router-dom";

export default function Logo({ className = "", dark = false }) {
  return (
    <Link to="/" data-testid="brand-logo-link" className={`mm-logo ${dark ? "is-dark" : ""} ${className}`}>
      <img width="42" height="42" src="/favicon.svg" alt="" />
      <span>Mobile<span>Mistri</span></span>
    </Link>
  );
}
