import { useBackToTop } from "../hooks/useBackToTop";

export default function FloatingActions() {
  const showBackToTop = useBackToTop(420);

  return (
    <div className="floating-actions">
      <button
        className={`back-to-top${showBackToTop ? " show" : ""}`}
        id="backToTop"
        type="button"
        aria-label="Volver arriba"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>

      <a
        href="https://wa.me/56984246656?text=Hola%20Roderick%2C%20quiero%20hablar%20sobre%20un%20proyecto."
        className="floating-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        title="Contactar por WhatsApp"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
          <path
            d="M16.01 3.2C9.04 3.2 3.38 8.86 3.38 15.83c0 2.23.58 4.41 1.69 6.33L3.2 28.8l6.82-1.79a12.58 12.58 0 0 0 5.99 1.52h.01c6.97 0 12.63-5.66 12.63-12.63 0-3.37-1.31-6.54-3.7-8.93a12.56 12.56 0 0 0-8.94-3.77Zm0 23.16h-.01a10.5 10.5 0 0 1-5.35-1.46l-.38-.23-4.05 1.06 1.08-3.95-.25-.4a10.46 10.46 0 0 1-1.61-5.56c0-5.8 4.72-10.52 10.53-10.52 2.81 0 5.45 1.1 7.44 3.08a10.45 10.45 0 0 1 3.08 7.44c0 5.81-4.72 10.54-10.52 10.54Zm5.77-7.88c-.32-.16-1.87-.92-2.16-1.03-.29-.1-.5-.16-.71.16-.21.31-.82 1.03-1 1.24-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.88-1.76-2.2-.19-.31-.02-.48.14-.64.14-.14.32-.37.47-.55.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.55-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.55.08-.84.4-.29.31-1.1 1.08-1.1 2.63s1.13 3.05 1.29 3.26c.16.21 2.22 3.39 5.38 4.75.75.32 1.34.52 1.8.66.75.24 1.44.21 1.98.13.6-.09 1.87-.76 2.13-1.5.26-.74.26-1.37.18-1.5-.07-.13-.29-.21-.6-.37Z"
            fill="currentColor"
          />
        </svg>
      </a>
    </div>
  );
}
