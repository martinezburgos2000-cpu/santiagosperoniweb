export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-[#FFD27F]/20 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center space-y-4">
          <p className="text-[#F5E0B7]/60">© 2025 Santiago Speroni — Todos los derechos reservados.</p>
          <div className="flex justify-center gap-6 text-sm">
            <a
              href="#music"
              className="text-[#F5E0B7]/60 hover:text-[#FFD27F] transition-colors duration-300 hover:drop-shadow-[0_0_8px_rgba(255,210,127,0.5)]"
            >
              Music
            </a>
            <a
              href="#gallery"
              className="text-[#F5E0B7]/60 hover:text-[#FFD27F] transition-colors duration-300 hover:drop-shadow-[0_0_8px_rgba(255,210,127,0.5)]"
            >
              Gallery
            </a>
            <a
              href="#contact"
              className="text-[#F5E0B7]/60 hover:text-[#FFD27F] transition-colors duration-300 hover:drop-shadow-[0_0_8px_rgba(255,210,127,0.5)]"
            >
              Booking
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
