/** Five made-up openings, a few seconds each, drawn and looped in css. */
export type Film = { title: string; by: string; length: string; first: string; scene: React.ReactNode };

export const films: Film[] = [
  {
    title: "the goose owes rent",
    by: "ottilie b.",
    length: "4:10",
    first: "a goose, a hallway, an envelope",
    scene: (
      <>
        <path d="M0 0h160v100H0z" fill="#e8b04a" />
        <path d="M0 78h160v22H0z" fill="#8a3f22" />
        <path d="M14 26h24v52H14zM68 26h24v52H68zM122 26h24v52h-24z" fill="#3f6b5c" />
        <path d="M33 52h2v3h-2zM87 52h2v3h-2zM141 52h2v3h-2z" fill="#f4e4bd" />
        <g className="fl-walk">
          <g className="fl-bob">
            <ellipse cx="0" cy="66" rx="13" ry="9" fill="#fff" />
            <path d="M7 64q6-4 5-20h5q3 16-6 26z" fill="#fff" />
            <circle cx="14.5" cy="43" r="4.5" fill="#fff" />
            <path d="M18 42l7 2-7 2z" fill="#e8622a" />
            <circle cx="15.5" cy="42" r=".9" fill="#111" />
            <path d="M23 42h11v8H23z" fill="#fff" stroke="#111" strokeWidth=".6" />
            <path d="M23 42l5.5 4 5.5-4" fill="none" stroke="#c33" strokeWidth=".8" />
          </g>
          <path d="M-3 74v7M4 74v7" stroke="#e8622a" strokeWidth="1.8" />
        </g>
      </>
    ),
  },
  {
    title: "my other moon",
    by: "dae-ho kim",
    length: "7:32",
    first: "one moon comes up. then one more",
    scene: (
      <>
        <path d="M0 0h160v100H0z" fill="#101c3a" />
        <path
          d="M20 18h1v1h-1zM52 10h1v1h-1zM96 22h1v1h-1zM132 12h1v1h-1zM144 34h1v1h-1zM8 40h1v1H8z"
          fill="#fff"
        />
        <circle className="fl-rise" cx="52" cy="46" r="15" fill="#f6ecc9" />
        <circle className="fl-rise fl-late" cx="104" cy="40" r="9" fill="#ff9d8a" />
        <path d="M0 78q40-16 80-4t80-6v32H0z" fill="#070d1e" />
        <path d="M74 62h2v12h-2zM71.5 74l3.5-6 3.5 6z" fill="#070d1e" />
        <circle cx="75" cy="60" r="2.5" fill="#070d1e" />
      </>
    ),
  },
  {
    title: "soup",
    by: "marta & ines",
    length: "1:31",
    first: "somebody very small is rowing",
    scene: (
      <>
        <path d="M0 0h160v100H0z" fill="#c33424" />
        <ellipse cx="80" cy="62" rx="66" ry="28" fill="#f7efe0" />
        <ellipse cx="80" cy="58" rx="56" ry="20" fill="#f0a43c" />
        <circle cx="48" cy="62" r="5" fill="#e06f22" />
        <circle cx="116" cy="54" r="4" fill="#e06f22" />
        <path d="M100 66q4-5 8 0-4 5-8 0z" fill="#4f8a3c" />
        <g className="fl-row">
          <path d="M66 54h26q-3 9-13 9t-13-9z" fill="#5a3320" />
          <circle cx="79" cy="45" r="3" fill="#ffe0c2" />
          <path d="M75.5 54q0-6 3.5-6t3.5 6z" fill="#2c4d8f" />
          <path d="M82 50l12 12" stroke="#f7efe0" strokeWidth="1.5" />
        </g>
        <path
          className="fl-steam"
          d="M56 30q-5-6 0-12t0-12M104 28q-5-6 0-12t0-12"
          fill="none"
          stroke="#fff"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity=".5"
        />
      </>
    ),
  },
  {
    title: "floor nine and a half",
    by: "p. oyelaran",
    length: "11:05",
    first: "the lift stops where it shouldn't",
    scene: (
      <>
        <path d="M0 0h160v100H0z" fill="#22302c" />
        <path d="M44 20h72v80H44z" fill="#0c1210" />
        <path d="M52 24h56v76H52z" fill="#ffd98a" />
        <path d="M76 100V66q0-6 5-6t5 6v34z" fill="#0c1210" />
        <circle cx="81" cy="54" r="5" fill="#0c1210" />
        <path className="fl-left" d="M52 24h28v76H52z" fill="#7d8f88" />
        <path className="fl-right" d="M80 24h28v76H80z" fill="#8d9f98" />
        <path d="M66 6h28v11H66z" fill="#0c1210" />
        <text
          className="fl-blink"
          x="80"
          y="14.5"
          textAnchor="middle"
          fontSize="8"
          fontWeight="700"
          fill="#ff5a3c"
        >
          9 1/2
        </text>
      </>
    ),
  },
  {
    title: "the night bus is a whale",
    by: "tomasz w.",
    length: "5:48",
    first: "it's late, but it's coming",
    scene: (
      <>
        <path d="M0 0h160v100H0z" fill="#0f5e66" />
        <path d="M0 84h160v16H0z" fill="#083b42" />
        <path d="M136 46h2v38h-2z" fill="#f4e4bd" />
        <path d="M130 40h14v9h-14z" fill="#f4c542" />
        <g className="fl-swim">
          <path d="M-46 58q0-24 36-24 34 0 38 22 2 12-14 14h-38q-22 0-22-12z" fill="#1c2f57" />
          <path d="M-44 56l-18-13q0 10 8 15-8 4-7 13z" fill="#1c2f57" />
          <path d="M-30 45h8v8h-8zM-18 45h8v8h-8zM-6 45h8v8h-8z" fill="#ffe28a" />
          <circle cx="15" cy="51" r="2" fill="#fff" />
          <path d="M8 62q8 3 16-2" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </>
    ),
  },
];
