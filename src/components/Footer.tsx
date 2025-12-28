export function Footer() {
  return (
    <footer
      className="relative z-[9999] w-full bg-[#FFE943] border-t border-black py-6 flex flex-col items-center justify-center gap-2 text-center"
      style={{ overflow: 'visible' }}
    >
      {/* Privacy note */}
      <p
        className="text-[10px] uppercase tracking-wider font-semibold text-black"
        style={{
          color: 'black',
          background: 'transparent',
          position: 'relative',
          zIndex: 10000,
        }}
      >
        ALL PROCESSING HAPPENS IN YOUR BROWSER. <br />
        <span className="text-black"> NO DATA LEAVES YOUR DEVICE.</span>
      </p>

      {/* Social links */}
      <div className="flex items-center gap-6 mt-2 relative z-[10000]">
        <a
          href="https://www.linkedin.com/in/ana-doliveira/"
          target="_blank"
          rel="noopener noreferrer"
          className="group"
          aria-label="LinkedIn"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5 text-black group-hover:text-white transition-colors"
          >
            <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v16H0V8zm7.5 0h4.8v2.2h.07c.67-1.26 2.3-2.6 4.73-2.6C21.38 7.6 24 10.2 24 15v9h-5v-8c0-1.9-.03-4.3-2.6-4.3-2.6 0-3 2-3 4.1V24h-5V8z" />
          </svg>
        </a>

        <a
          href="https://github.com/anaverse"
          target="_blank"
          rel="noopener noreferrer"
          className="group"
          aria-label="GitHub"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-5 h-5 text-black group-hover:text-white transition-colors"
          >
            <path d="M12 0C5.37 0 0 5.4 0 12.1c0 5.35 3.44 9.88 8.2 11.48.6.1.82-.26.82-.58v-2.17c-3.34.73-4.04-1.63-4.04-1.63-.55-1.4-1.36-1.77-1.36-1.77-1.1-.77.08-.76.08-.76 1.2.09 1.83 1.26 1.83 1.26 1.08 1.86 2.83 1.32 3.52 1.01.11-.8.42-1.33.76-1.63-2.67-.3-5.47-1.36-5.47-6.03 0-1.33.47-2.42 1.25-3.27-.13-.3-.54-1.52.12-3.16 0 0 1.01-.33 3.3 1.25a11.3 11.3 0 0 1 6 0c2.28-1.58 3.3-1.25 3.3-1.25.66 1.64.25 2.86.12 3.16.78.85 1.25 1.94 1.25 3.27 0 4.69-2.8 5.72-5.48 6.03.43.37.81 1.09.81 2.2v3.27c0 .32.22.69.83.58C20.56 21.98 24 17.45 24 12.1 24 5.4 18.63 0 12 0z" />
          </svg>
        </a>

        <a
          href="https://github.com/anaverse/pixelflipping/issues/new"
          target="_blank"
          rel="noopener noreferrer"
          className="group"
          aria-label="Suggest a feature"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5 text-black group-hover:text-white transition-colors"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </a>
      </div>
    </footer>
  );
}



