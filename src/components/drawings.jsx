// Each product drawing has two states: a line sketch, and the finished thing in colour.

const SIDE_STONES = [-52, -36, 36, 52];

export function Ring({ finished }) {
  const line = finished ? '#6b4300' : 'currentColor';
  const stone = finished ? '#e4f5ff' : 'none';

  return (
    <svg viewBox="0 0 480 400" aria-hidden="true">
      {!finished && (
        <g stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" opacity="0.5">
          <path d="M240 20V385M90 245H390" />
          <circle cx="240" cy="245" r="96" fill="none" />
        </g>
      )}

      <g stroke={line} strokeWidth="2" strokeLinejoin="round">
        <path
          fill={finished ? '#ffdf87' : 'none'}
          fillRule="evenodd"
          d="M240 135a110 110 0 1 0 0 220a110 110 0 1 0 0-220zM240 163a82 82 0 1 1 0 164a82 82 0 1 1 0-164z"
        />
        {finished && (
          <path d="M152 205a97 97 0 0 0-2 76" fill="none" stroke="#fff8e0" strokeWidth="9" strokeLinecap="round" />
        )}
        {SIDE_STONES.map((angle) => (
          <circle key={angle} cx="240" cy="149" r="9" fill={stone} transform={`rotate(${angle} 240 245)`} />
        ))}
        <path fill={finished ? '#e9ae2c' : 'none'} d="M218 117l-5 32h54l-5-32-22 25z" />
        <path fill={stone} d="M208 50h64l24 28-56 64-56-64z" />
        <path fill={finished ? '#b9e2f7' : 'none'} d="M184 78h112M208 50l12 28 20 64 20-64 12-28M220 78l20-28 20 28" />
      </g>
    </svg>
  );
}

const PILLARS = [88, 366];
const LAMPS = [152, 328];
const CHAIRS = [198, 246];
const GARLAND = 'M114 176q31.5 52 63 0q31.5 52 63 0q31.5 52 63 0q31.5 52 63 0';

export function Mandapam({ finished }) {
  const fill = (colour) => (finished ? colour : 'none');

  return (
    <svg viewBox="0 0 480 400" aria-hidden="true">
      {!finished && (
        <g stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" opacity="0.5">
          <path d="M240 8V392M30 330H450M101 60V392M379 60V392" />
        </g>
      )}

      <g stroke={finished ? '#5a2410' : 'currentColor'} strokeWidth="2" strokeLinejoin="round">
        {finished && <path d="M114 176h252v154H114z" fill="#fff3d6" stroke="none" />}

        <path fill={fill('#ffdf87')} d="M196 82c0-34 44-36 44-60 0 24 44 26 44 60z" />
        <circle cx="240" cy="17" r="5" fill={fill('#e9ae2c')} />
        <path fill={fill('#d8433b')} d="M176 82h128l24 32H152z" />
        <path fill={fill('#ffdf87')} d="M128 114h224l28 36H100z" />
        <path fill={fill('#d8433b')} d="M74 150h332v26H74z" />

        {PILLARS.map((x) => (
          <g key={x}>
            <path fill={fill('#fffaf0')} d={`M${x} 190h26v126h-26z`} />
            <path fill={fill('#e9ae2c')} d={`M${x - 7} 176h40v14h-40zM${x - 7} 316h40v14h-40z`} />
          </g>
        ))}

        {CHAIRS.map((x) => (
          <g key={x}>
            <path fill={fill('#d8433b')} d={`M${x} 318v-60a18 18 0 0 1 36 0v60z`} />
            <path fill={fill('#e9ae2c')} d={`M${x - 3} 292h42v12h-42zM${x} 304h6v26h-6zM${x + 30} 304h6v26h-6z`} />
          </g>
        ))}

        {LAMPS.map((x) => (
          <g key={x}>
            <path fill={fill('#e9ae2c')} d={`M${x - 3} 280h6v42l9 8h-24l9-8z`} />
            <path fill={fill('#e9ae2c')} d={`M${x - 14} 270h28l-7 10h-14z`} />
            <path fill={fill('#ff8a1f')} d={`M${x} 246q10 14 0 22q-10-8 0-22z`} />
          </g>
        ))}

        <path fill={fill('#ffdf87')} d="M56 330h368v20H56z" />
        <path fill={fill('#e9ae2c')} d="M34 350h412v22H34z" />

        {finished ? (
          <g fill="none" strokeLinecap="round" strokeDasharray="0 10">
            <path d={GARLAND} stroke="#5a2410" strokeWidth="13" />
            <path d={GARLAND} stroke="#ff9a1f" strokeWidth="10" />
          </g>
        ) : (
          <path d={GARLAND} fill="none" />
        )}
      </g>
    </svg>
  );
}

// Small icons for the project list. "tint" shapes take the current mood colour.
const PROJECT_DRAWINGS = {
  payroll: (
    <>
      <path className="tint" d="M12 6h32v50l-5-4-6 4-5-4-6 4-5-4-5 4z" />
      <path d="M20 16h16M20 23h16M20 16h5c9 0 9 12 0 12h-5l11 13" />
      <circle className="page" cx="48" cy="46" r="10" />
      <path d="M44 46l3 3 6-6" />
    </>
  ),
  tracker: (
    <>
      <rect className="page" x="14" y="4" width="36" height="56" rx="6" />
      <path className="tint" d="M32 18l13 7v15l-13 7-13-7V25z" />
      <path d="M19 25l13 7 13-7M32 32v15M28 54h8" />
    </>
  ),
  crop: (
    <>
      <path d="M32 54V24" />
      <path className="tint" d="M32 36C16 38 10 28 10 16c14 0 22 8 22 20z" />
      <path className="tint" d="M32 28c0-12 8-20 22-20 0 12-6 22-22 20z" />
      <path d="M6 54h52M14 60h10M38 60h12" />
    </>
  ),
  website: (
    <>
      <rect className="page" x="5" y="10" width="54" height="44" rx="5" />
      <path className="tint" d="M5 22v-7a5 5 0 0 1 5-5h44a5 5 0 0 1 5 5v7z" />
      <path d="M12 16h.01M19 16h.01M24 31l-7 7 7 7M40 31l7 7-7 7M35 29l-6 18" />
    </>
  ),
};

export function ProjectIcon({ name }) {
  return (
    <svg className="project-icon" viewBox="0 0 64 64" aria-hidden="true">
      {PROJECT_DRAWINGS[name]}
    </svg>
  );
}
