export function PastelBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FFF8F3]"
      style={{ contain: 'strict' }}
    >
      {/* Warm cream-to-soft-blush ambient base wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 12%, rgba(255, 214, 230, 0.56) 0%, transparent 48%), radial-gradient(circle at 86% 20%, rgba(232, 218, 255, 0.54) 0%, transparent 48%), radial-gradient(circle at 78% 88%, rgba(255, 222, 234, 0.5) 0%, transparent 50%), radial-gradient(circle at 14% 84%, rgba(255, 234, 220, 0.56) 0%, transparent 48%)',
        }}
      />

      {/* Soft dreamy pastel clouds rendered via pure radial gradients (zero expensive GPU blur-3xl) */}
      <div
        className="animate-blob-drift absolute -top-24 -left-24 h-80 w-80 rounded-full sm:h-[420px] sm:w-[420px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 210, 228, 0.55) 0%, rgba(255, 210, 228, 0.22) 45%, transparent 72%)',
        }}
      />
      <div
        className="animate-blob-drift-alt absolute top-[14%] -right-24 h-80 w-80 rounded-full sm:h-[420px] sm:w-[420px]"
        style={{
          background:
            'radial-gradient(circle, rgba(230, 216, 255, 0.52) 0%, rgba(230, 216, 255, 0.2) 45%, transparent 72%)',
        }}
      />
      <div
        className="animate-blob-drift absolute -bottom-28 left-[14%] h-80 w-80 rounded-full sm:h-[440px] sm:w-[440px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 220, 234, 0.5) 0%, rgba(255, 220, 234, 0.18) 45%, transparent 72%)',
        }}
      />

      {/* Subtle floating tiny hearts in outer atmosphere */}
      <svg
        viewBox="0 0 24 24"
        className="animate-heart-gentle absolute top-[11%] left-[9%] h-4 w-4 text-[#F8AFC8]/65 sm:h-5 sm:w-5"
        fill="currentColor"
      >
        <path d="M12 20.4C12 20.4 4 15.2 4 9.2C4 6.4 6.2 4.3 8.8 4.3C10.4 4.3 11.4 5.2 12 6.3C12.6 5.2 13.6 4.3 15.2 4.3C17.8 4.3 20 6.4 20 9.2C20 15.2 12 20.4 12 20.4Z" />
      </svg>

      <svg
        viewBox="0 0 24 24"
        style={{ animationDelay: '1.1s' }}
        className="animate-heart-gentle absolute top-[22%] right-[10%] h-3.5 w-3.5 text-[#D8C1FA]/75 sm:h-4 sm:w-4"
        fill="currentColor"
      >
        <path d="M12 20.4C12 20.4 4 15.2 4 9.2C4 6.4 6.2 4.3 8.8 4.3C10.4 4.3 11.4 5.2 12 6.3C12.6 5.2 13.6 4.3 15.2 4.3C17.8 4.3 20 6.4 20 9.2C20 15.2 12 20.4 12 20.4Z" />
      </svg>

      <svg
        viewBox="0 0 24 24"
        style={{ animationDelay: '1.9s' }}
        className="animate-heart-gentle absolute bottom-[14%] left-[12%] h-3.5 w-3.5 text-[#F6B6CD]/60"
        fill="currentColor"
      >
        <path d="M12 20.4C12 20.4 4 15.2 4 9.2C4 6.4 6.2 4.3 8.8 4.3C10.4 4.3 11.4 5.2 12 6.3C12.6 5.2 13.6 4.3 15.2 4.3C17.8 4.3 20 6.4 20 9.2C20 15.2 12 20.4 12 20.4Z" />
      </svg>

      {/* Tiny gently swaying pastel daisy flowers near corners */}
      <svg
        viewBox="0 0 36 36"
        className="animate-flower-sway absolute bottom-[10%] right-[9%] h-7 w-7 opacity-65 sm:h-8 sm:w-8"
        fill="none"
      >
        <circle cx="18" cy="10" r="4.5" fill="#FFFDFB" />
        <circle cx="25.5" cy="15.2" r="4.5" fill="#FFFDFB" />
        <circle cx="22.8" cy="24" r="4.5" fill="#FFFDFB" />
        <circle cx="13.2" cy="24" r="4.5" fill="#FFFDFB" />
        <circle cx="10.5" cy="15.2" r="4.5" fill="#FFFDFB" />
        <circle cx="18" cy="17.5" r="4" fill="#FFE09E" />
      </svg>

      <svg
        viewBox="0 0 36 36"
        style={{ animationDelay: '1.5s' }}
        className="animate-flower-sway absolute top-[72%] left-[5%] hidden h-6 w-6 opacity-55 sm:block"
        fill="none"
      >
        <circle cx="18" cy="10" r="4.2" fill="#FFE6F0" />
        <circle cx="25.2" cy="15.2" r="4.2" fill="#FFE6F0" />
        <circle cx="22.5" cy="23.8" r="4.2" fill="#FFE6F0" />
        <circle cx="13.5" cy="23.8" r="4.2" fill="#FFE6F0" />
        <circle cx="10.8" cy="15.2" r="4.2" fill="#FFE6F0" />
        <circle cx="18" cy="17.5" r="3.6" fill="#FFD98E" />
      </svg>

      {/* Tiny calm pastel sparkles */}
      <svg
        viewBox="0 0 20 20"
        className="animate-soft-sparkle absolute top-[34%] left-[7%] h-3.5 w-3.5 text-[#F4B4CD]/75"
        fill="currentColor"
      >
        <path d="M10 1L11.7 8.3L19 10L11.7 11.7L10 19L8.3 11.7L1 10L8.3 8.3L10 1Z" />
      </svg>

      <svg
        viewBox="0 0 20 20"
        style={{ animationDelay: '1.4s' }}
        className="animate-soft-sparkle absolute bottom-[28%] right-[7%] h-3 w-3 text-[#CBB5F5]/80"
        fill="currentColor"
      >
        <path d="M10 1L11.7 8.3L19 10L11.7 11.7L10 19L8.3 11.7L1 10L8.3 8.3L10 1Z" />
      </svg>
    </div>
  );
}
