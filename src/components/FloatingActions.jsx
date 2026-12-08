import { useBackToTop } from "../hooks/useBackToTop";

export default function FloatingActions() {
  const showBackToTop = useBackToTop(420);

  return (
    <>
      <a
        href="https://wa.me/56984246656?text=Hola%20Roderick%2C%20quiero%20hablar%20sobre%20un%20proyecto."
        className="floating-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        title="Contactar por WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            d="M20.5 3.5A11 11 0 0 0 3.3 16.7L2 22l5.4-1.3a11 11 0 1 0 13.1-17.2Zm-8.5 17a9.1 9.1 0 0 1-4.6-1.2l-.3-.2-3.2.8.9-3.1-.2-.3a9 9 0 1 1 7.4 4Zm5-6.7c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.3.2-.6.1a7.2 7.2 0 0 1-2.1-1.3 8 8 0 0 1-1.5-1.9c-.2-.3 0-.5.1-.7l.5-.6.2-.4c.1-.2 0-.4 0-.6l-.9-2.2c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.6.1-.9.4s-1.1 1.1-1.1 2.8 1.2 3.2 1.4 3.4 2.3 3.5 5.5 4.9c.8.3 1.4.5 1.9.7.8.2 1.5.2 2 .1.7-.1 1.8-.8 2-1.6.3-.8.3-1.4.2-1.6-.1-.1-.3-.2-.6-.4Z"
            fill="currentColor"
          />
        </svg>
      </a>

      <button
        className={`back-to-top${showBackToTop ? " show" : ""}`}
        id="backToTop"
        type="button"
        aria-label="Volver arriba"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
    </>
  );
}
