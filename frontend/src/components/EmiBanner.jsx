import { CreditCard } from "lucide-react";
import { Link } from "react-router-dom";

export default function EmiBanner() {
  return (
    <Link to="/book" data-testid="emi-banner" className="emi-banner">
      <CreditCard size={16} />
      <span>Fix now, pay later with <b>No-Cost EMI</b> <span className="hidden sm:inline">on credit cards </span>at <b>MobileMistri</b></span>
    </Link>
  );
}
