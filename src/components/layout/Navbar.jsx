import { useState } from "react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { navigationLinks, profile } from "../../data/profile";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <Container as="nav" aria-label="Primary navigation" className="py-3.5">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#home"
            className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-slate-900 transition-colors hover:text-blue-600"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-blue-200 bg-blue-50 font-mono text-xs font-semibold text-blue-700">
              {profile.initials}
            </span>
            <span>{profile.brand}</span>
          </a>

          <button
            type="button"
            className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-md border border-slate-300 text-slate-700 transition-colors hover:bg-slate-50 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
          </button>

          <div
            id="primary-navigation"
            className={`${
              isOpen ? "block" : "hidden"
            } absolute left-0 right-0 top-full border-b border-slate-200 bg-white px-4 py-4 shadow-sm md:static md:block md:border-none md:bg-transparent md:p-0 md:shadow-none`}
          >
            <ul className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
              {navigationLinks.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => setIsOpen(false)}
                    className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="md:pl-2">
                <Button
                  href="#contact"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                >
                  Contact
                </Button>
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </header>
  );
}
