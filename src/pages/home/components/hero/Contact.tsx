import { useState } from "react";
import { useClickSound, useHoverSound } from "../../../../hooks/useAudio";
import Photo from "./Photo";

export default function Contact() {
  const hoverSound = useHoverSound();
  const clickSound = useClickSound();
  const [copySuccessEmail, setCopySuccessEmail] = useState("");
  const [copySuccessPhone, setCopySuccessPhone] = useState("");

  const email = "tu.email@ejemplo.com";
  const phone = "+1 (555) 123-4567";

  const copyToClipboardEmail = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopySuccessEmail(type);
      setTimeout(() => setCopySuccessEmail(""), 2000);
    } catch (err) {
      console.error("Error al copiar:", err);
    }
  };

  const copyToClipboardPhone = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopySuccessPhone(type);
      setTimeout(() => setCopySuccessPhone(""), 2000);
    } catch (err) {
      console.error("Error al copiar:", err);
    }
  };

  return (
    <div className="">
      {/* Foto de perfil con efectos */}
      <Photo className="hidden lg:block lg:mb-14" />

      {/* Información de contacto mejorada */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Email */}
        <div className="bg-card border border-primary rounded-xl p-4 hover:shadow-xl hover:border-accent-primary transition-all duration-300 group">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-base font-semibold text-accent-primary flex items-center">
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              Email
            </h3>
            <div className="w-6 h-6 bg-accent-primary bg-opacity-20 rounded-full flex items-center justify-center group-hover:bg-opacity-30 transition-all duration-300">
              <svg
                className="w-3 h-3 text-accent-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>
          </div>
          <p className="text-secondary mb-3 break-all font-mono text-xs">
            {email}
          </p>
          <button
            onClick={() => {
              clickSound.play();
              copyToClipboardEmail(email, "email");
            }}
            onMouseEnter={() => hoverSound.play()}
            className="cursor-pointer btn-primary w-full py-2 rounded-lg font-semibold transform hover:scale-105 transition-all duration-300 flex items-center justify-center group"
          >
            {copySuccessEmail === "email" ? (
              <>
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                ¡Copiado!
              </>
            ) : (
              <>
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8m-4-4v4m0 0l-3-3m3 3l3-3"
                  />
                </svg>
                Copiar Email
              </>
            )}
          </button>
        </div>

        {/* Teléfono */}
        <div className="bg-card border border-primary rounded-xl p-4 hover:shadow-xl hover:border-accent-secondary transition-all duration-300 group">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-base font-semibold text-accent-secondary flex items-center">
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              Teléfono
            </h3>
            <div className="w-6 h-6 bg-accent-secondary bg-opacity-20 rounded-full flex items-center justify-center group-hover:bg-opacity-30 transition-all duration-300">
              <svg
                className="w-3 h-3 text-accent-secondary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>
          </div>
          <p className="text-secondary mb-3 font-mono text-xs">{phone}</p>
          <button
            onClick={() => {
              clickSound.play();
              copyToClipboardPhone(phone, "phone");
            }}
            onMouseEnter={() => hoverSound.play()}
            className="cursor-pointer btn-secondary w-full py-2 rounded-lg font-semibold transform hover:scale-105 transition-all duration-300 flex items-center justify-center group"
          >
            {copySuccessPhone === "phone" ? (
              <>
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                ¡Copiado!
              </>
            ) : (
              <>
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8m-4-4v4m0 0l-3-3m3 3l3-3"
                  />
                </svg>
                Copiar Teléfono
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
