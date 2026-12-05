// Inline SVG logo sprite. Use <Logo name="react" /> anywhere.
// To add a logo: add a <symbol id="i-yourname"> here and reference it in data/content.js.
export default function LogoSprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <symbol id="i-flutter" viewBox="0 0 24 24">
          <path fill="#47C5FB" d="M14 2 4 12l2.5 2.5L19 2z" />
          <path fill="#47C5FB" d="m14 11-4 4 2.5 2.5L19 11z" />
          <path fill="#00569E" d="m10 15 2.5 2.5L10 20l2 2h6.5l-6-6z" />
        </symbol>
        <symbol id="i-dart" viewBox="0 0 24 24">
          <path fill="#01579B" d="M4 8l4-4h9l3 3v10l-4 4H9L4 16z" />
          <path fill="#40C4FF" d="M8 4h9l3 3-8 1z" />
          <path fill="#29B6F6" d="M4 8l8 0-3 12-5-4z" />
        </symbol>
        <symbol id="i-react" viewBox="0 0 24 24">
          <g fill="none" stroke="#61DAFB" strokeWidth="1.3">
            <ellipse cx="12" cy="12" rx="10" ry="4" />
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
          </g>
          <circle cx="12" cy="12" r="1.9" fill="#61DAFB" />
        </symbol>
        <symbol id="i-js" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="2" fill="#F7DF1E" />
          <text x="12.5" y="19" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="Poppins,sans-serif" fill="#111">JS</text>
        </symbol>
        <symbol id="i-html" viewBox="0 0 24 24">
          <path fill="#E44D26" d="M4 3h16l-1.5 16.5L12 22l-6.5-2.5z" />
          <text x="12" y="16.5" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="Poppins,sans-serif" fill="#fff">5</text>
        </symbol>
        <symbol id="i-css" viewBox="0 0 24 24">
          <path fill="#1572B8" d="M4 3h16l-1.5 16.5L12 22l-6.5-2.5z" />
          <text x="12" y="16.5" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="Poppins,sans-serif" fill="#fff">3</text>
        </symbol>
        <symbol id="i-py" viewBox="0 0 24 24">
          <path fill="#3776AB" d="M12 2C8 2 8 3.5 8 5v2h4v1H6.5C4 8 3 10 3 12.5S4 17 6.5 17H8v-2.5C8 12.5 9.5 11 11.5 11h4c1.5 0 2.5-1 2.5-2.5V5c0-1.5-2-3-6-3z" />
          <path fill="#FFD43B" d="M12 22c4 0 4-1.5 4-3v-2h-4v-1h5.5c2.5 0 3.5-2 3.5-4.5S20 7 17.5 7H16v2.5c0 2-1.5 3.5-3.5 3.5h-4C7 13 6 14 6 15.5V19c0 1.5 2 3 6 3z" />
          <circle cx="9.5" cy="4.5" r=".8" fill="#fff" />
          <circle cx="14.5" cy="19.5" r=".8" fill="#fff" />
        </symbol>
        <symbol id="i-dj" viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#092E20" />
          <text x="12" y="16.5" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="Poppins,sans-serif" fill="#44B78B">dj</text>
        </symbol>
        <symbol id="i-java" viewBox="0 0 24 24">
          <path fill="#E76F00" d="M5 11h11v4a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" />
          <path d="M16 12.5h1.5a2 2 0 0 1 0 4H16" fill="none" stroke="#E76F00" strokeWidth="1.5" />
          <path d="M8.5 3c1.5 1.5-1.5 2.5 0 5M12.5 3c1.5 1.5-1.5 2.5 0 5M4 21.5h13" stroke="#5382A1" fill="none" strokeWidth="1.5" strokeLinecap="round" />
        </symbol>
        <symbol id="i-sql" viewBox="0 0 24 24">
          <g fill="none" stroke="#336791" strokeWidth="1.7">
            <ellipse cx="12" cy="6" rx="7" ry="3" />
            <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
          </g>
        </symbol>
        <symbol id="i-supa" viewBox="0 0 24 24">
          <path fill="#3ECF8E" d="M13.5 2 4 13.5h7L10.5 22 20 10.5h-7z" />
        </symbol>
        <symbol id="i-git" viewBox="0 0 24 24">
          <rect x="4.5" y="4.5" width="15" height="15" rx="2" transform="rotate(45 12 12)" fill="#F05032" />
          <g stroke="#fff" strokeWidth="1.5" fill="none"><path d="M10 8.5v7M10 12h4" /></g>
          <circle cx="10" cy="8.5" r="1.5" fill="#fff" />
          <circle cx="10" cy="15.5" r="1.5" fill="#fff" />
          <circle cx="14.5" cy="12" r="1.5" fill="#fff" />
        </symbol>
        <symbol id="i-gh" viewBox="0 0 24 24">
          <path fill="currentColor" d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A10 10 0 0 0 12 2z" />
        </symbol>
        <symbol id="i-mkt" viewBox="0 0 24 24">
          <path fill="#EC4899" d="M3 10v4h3l7 4V6L6 10z" />
          <path d="M16 9a4 4 0 0 1 0 6" stroke="#EC4899" fill="none" strokeWidth="1.8" strokeLinecap="round" />
        </symbol>
        <symbol id="i-seo" viewBox="0 0 24 24">
          <circle cx="10.5" cy="10.5" r="6" fill="none" stroke="#F59E0B" strokeWidth="2" />
          <path d="m15 15 6 6" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
        </symbol>
        <symbol id="i-ai" viewBox="0 0 24 24">
          <path fill="#8B5CF6" d="m11 2 2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
          <path fill="#8B5CF6" d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
        </symbol>
        <symbol id="i-ml" viewBox="0 0 24 24">
          <path d="M5 6l7 6-7 6M12 12h7M5 6l14 6M5 18l14-6" fill="none" stroke="#10B981" strokeWidth="1.3" />
          <g fill="#10B981">
            <circle cx="5" cy="6" r="2" />
            <circle cx="5" cy="18" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="19" cy="12" r="2" />
          </g>
        </symbol>
        <symbol id="i-rest" viewBox="0 0 24 24">
          <rect x="2" y="5" width="20" height="14" rx="4" fill="#0EA5E9" />
          <text x="12" y="15.5" fontSize="8" fontWeight="700" textAnchor="middle" fontFamily="Poppins,sans-serif" fill="#fff">API</text>
        </symbol>
        <symbol id="i-postman" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" fill="#FF6C37" />
          <path d="M7.5 16.5 15 9m0 0h-4.5M15 9v4.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </symbol>
        <symbol id="i-netlify" viewBox="0 0 24 24">
          <path fill="#00C7B7" d="M12 2 22 12 12 22 2 12z" />
          <path d="M8.5 15.5v-7l7 7v-7" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </symbol>
        <symbol id="i-json" viewBox="0 0 24 24">
          <path d="M9 3Q6 3 6 7v2q0 3-2 3 2 0 2 3v2q0 4 3 4M15 3q3 0 3 4v2q0 3 2 3-2 0-2 3v2q0 4-3 4" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </symbol>
        <symbol id="i-vite" viewBox="0 0 24 24">
          <path fill="#8B5CF6" d="M20.5 4 12 21 3.5 4z" />
          <path fill="#FBBF24" d="M13.5 3 8 12.5h3.5L10.5 19 16 9.5h-3.5z" />
        </symbol>
        <symbol id="i-vscode" viewBox="0 0 24 24">
          <path fill="#0078D4" d="M17 2l5 2.5v15L17 22 8 13.5 4 16.5l-2-1v-7l2-1L8 10.5z" />
          <path fill="#fff" fillOpacity=".35" d="M17 7v10l-5.5-5z" />
        </symbol>
        <symbol id="i-xcode" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#1575F9" />
          <path d="M7 17.5 13.5 11" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          <rect x="10.5" y="5.5" width="8" height="3.5" rx="1" transform="rotate(45 14.5 7.25)" fill="#fff" />
        </symbol>
        <symbol id="i-androidstudio" viewBox="0 0 24 24">
          <path d="M5 16a7 7 0 0 1 14 0z" fill="#3DDC84" />
          <path d="M8.5 9.5 7 7M15.5 9.5 17 7" stroke="#3DDC84" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="9.5" cy="13" r=".9" fill="#073042" />
          <circle cx="14.5" cy="13" r=".9" fill="#073042" />
          <rect x="5" y="17.5" width="14" height="3" rx="1.5" fill="#3DDC84" opacity=".4" />
        </symbol>
        <symbol id="i-storyboard" viewBox="0 0 24 24">
          <rect x="2" y="5" width="8" height="14" rx="2" fill="none" stroke="#0A84FF" strokeWidth="1.6" />
          <rect x="14" y="5" width="8" height="14" rx="2" fill="#0A84FF" fillOpacity=".25" stroke="#0A84FF" strokeWidth="1.6" />
          <path d="M10.5 12h3M12.5 10.5l1.5 1.5-1.5 1.5" stroke="#0A84FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </symbol>
        <symbol id="i-bootstrap" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#7952B3" />
          <text x="12" y="17.5" fontSize="13" fontWeight="700" textAnchor="middle" fontFamily="Poppins,sans-serif" fill="#fff">B</text>
        </symbol>
        <symbol id="i-mysql" viewBox="0 0 24 24">
          <path d="M12 3C7.6 3 4.5 4.3 4.5 6s3.1 3 7.5 3 7.5-1.3 7.5-3S16.4 3 12 3z" fill="#00758F" />
          <path d="M4.5 6v12c0 1.7 3.1 3 7.5 3s7.5-1.3 7.5-3V6c0 1.7-3.1 3-7.5 3S4.5 7.7 4.5 6z" fill="#00758F" fillOpacity=".75" />
          <path d="M4.5 12c0 1.7 3.1 3 7.5 3s7.5-1.3 7.5-3" stroke="#F29111" strokeWidth="1.6" fill="none" />
        </symbol>
        <symbol id="i-mongodb" viewBox="0 0 24 24">
          <path d="M12 2c3.5 3.8 5.5 7 5.5 10.5A5.5 5.5 0 0 1 13 17.9V22h-2v-4.1A5.5 5.5 0 0 1 6.5 12.5C6.5 9 8.5 5.800 12 2z" fill="#47A248" />
          <path d="M12 6v15" stroke="#fff" strokeOpacity=".6" strokeWidth=".8" />
        </symbol>
        <symbol id="i-express" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#E5E7EB" />
          <text x="12" y="16.5" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="Poppins,sans-serif" fill="#111">ex</text>
        </symbol>
        <symbol id="i-nodejs" viewBox="0 0 24 24">
          <path d="M12 2l8.5 5v10L12 22l-8.5-5V7z" fill="#5FA04E" />
          <text x="12" y="15.5" fontSize="8" fontWeight="700" textAnchor="middle" fontFamily="Poppins,sans-serif" fill="#fff">JS</text>
        </symbol>
        <symbol id="i-vercel" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" fill="#000" />
          <path d="M12 7l5.5 9.5h-11z" fill="#fff" />
        </symbol>
        <symbol id="i-wamp" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#F58220" />
          <text x="12" y="17" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="Poppins,sans-serif" fill="#fff">W</text>
          <circle cx="18.5" cy="5.5" r="2.4" fill="#22C55E" stroke="#fff" strokeWidth="1" />
        </symbol>
      </defs>
    </svg>
  )
}

export function Logo({ name }) {
  return (
    <svg className="lg" aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  )
}
