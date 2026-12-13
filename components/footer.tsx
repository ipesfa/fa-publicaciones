"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"

export function Footer() {
  const [isVisible, setIsVisible] = useState(false)
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.5 },
    )

    if (footerRef.current) {
      observer.observe(footerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <footer ref={footerRef} className="py-16 px-6 bg-sage-primary border-t border-deep-black/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          {/* Logo and description */}
          <div className="flex-1">
            <div className="flex items-center mb-4">
              <img 
                src="/logos/fa-publicaciones-logo.png" 
                alt="FA Publicaciones" 
                className="h-12 w-auto mr-4"
              />
            </div>
            <p className="font-neue-machina text-sm text-deep-black/70 leading-relaxed max-w-md">
              Sello institucional que reúne nuestros dos proyectos culturales. Portal de publicaciones académicas del Instituto Provincial de Enseñanza Superior Florentino Ameghino.
            </p>
          </div>

          {/* Social Media */}
          <div className="flex flex-col items-start md:items-end">
            <h3 className="font-neue-machina text-sm font-medium text-deep-black/80 uppercase tracking-[0.15em] mb-4">
              Seguinos
            </h3>
            <div className="flex space-x-4">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/fa_publicaciones/"
                target="_blank"
                aria-label="Instagram de FA Publicaciones (se abre en una pestaña nueva)"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-deep-black/10 hover:bg-deep-black/20 rounded-lg flex items-center justify-center transition-all duration-300 group"
              >
                <svg
                  className="w-5 h-5 text-deep-black/70 group-hover:text-deep-black transition-colors duration-300"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-12 pt-8 border-t border-deep-black/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-neue-machina text-sm text-deep-black/60">
              © {new Date().getFullYear()} IPES Florentino Ameghino. Todos los derechos reservados.
            </p>
            <div className="flex items-center space-x-6">
              <Link
                href="/acerca-de"
                className="font-neue-machina text-sm text-deep-black/60 hover:text-deep-black transition-colors duration-300"
              >
                Acerca de
              </Link>
              <Link
                href="/institucional"
                className="font-neue-machina text-sm text-deep-black/60 hover:text-deep-black transition-colors duration-300"
              >
                Institucional
              </Link>
              <a
                href="https://faeditorial.ipesfa-ushuaia.edu.ar/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-neue-machina text-sm text-deep-black/60 hover:text-deep-black transition-colors duration-300"
              >
                FA Editorial
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
