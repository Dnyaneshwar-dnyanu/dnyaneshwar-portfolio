import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="wrap site-footer meta">
      <p>© {new Date().getFullYear()} Dnyaneshwar Bhajantri</p>
      <a className="text-link" href="#hero">Back to top <ArrowUp /></a>
    </footer>
  );
}
