/** Small drawn scenes that stand in for a camera roll. */
const S = ({ bg, children }: { bg: string; children: React.ReactNode }) => (
  <svg
    viewBox="0 0 90 120"
    preserveAspectRatio="xMidYMid slice"
    className="block h-full w-full"
    aria-hidden="true"
  >
    <rect width="90" height="120" fill={bg} />
    {children}
  </svg>
);

export type Photo = { id: string; day: string; alt: string; art: React.ReactNode };

export const roll: Photo[] = [
  {
    id: "toast",
    day: "Mon",
    alt: "Toast and coffee",
    art: (
      <S bg="#c98f55">
        <circle cx="38" cy="70" r="33" fill="#f3ead9" />
        <circle cx="38" cy="70" r="25" fill="#e9dcc4" />
        <path d="M22 60q0-9 9-9h15q9 0 9 9 0 5-4 7v18H26V67q-4-2-4-7z" fill="#a8652c" />
        <path d="M27 61q0-5 5-5h13q5 0 5 5 0 3-3 5v14H30V66q-3-2-3-5z" fill="#e8b264" />
        <circle cx="74" cy="25" r="17" fill="#fbf6ec" />
        <circle cx="74" cy="25" r="12" fill="#4a2a18" />
      </S>
    ),
  },
  {
    id: "rink",
    day: "Tue",
    alt: "Two people skating at night",
    art: (
      <S bg="#1c2a44">
        <path d="M0 62h90v58H0z" fill="#c9d9e6" />
        <path d="M0 62h90v5H0z" fill="#8fa8bd" />
        <path d="M0 26q45 18 90 0" stroke="#5a6a86" fill="none" />
        {[8, 25, 45, 65, 82].map((x, i) => (
          <circle key={x} cx={x} cy={[29, 34, 36, 34, 29][i]} r="2.6" fill="#ffd98a" />
        ))}
        <g strokeLinecap="round" strokeWidth="7" fill="none">
          <path d="M34 66v16l-6 16M34 82l7 15" stroke="#26262b" strokeWidth="5" />
          <path d="M34 62v18" stroke="#c8402f" strokeWidth="11" />
          <path d="M57 66v16l-6 15M57 82l7 13" stroke="#3c4a3a" strokeWidth="5" />
          <path d="M57 62v18" stroke="#e5a93a" strokeWidth="11" />
          <path d="M40 66l11 3" stroke="#c8402f" strokeWidth="5" />
        </g>
        <circle cx="34" cy="49" r="6" fill="#d9a27c" />
        <path d="M28 48q0-7 6-7t6 7z" fill="#f1ece2" />
        <circle cx="57" cy="49" r="6" fill="#8a573b" />
        <path d="M51 48q0-7 6-7t6 7z" fill="#26262b" />
      </S>
    ),
  },
  {
    id: "bus",
    day: "Wed",
    alt: "A snowy street through a bus window",
    art: (
      <S bg="#2b2d30">
        <rect x="8" y="12" width="74" height="72" rx="7" fill="#aab9c4" />
        <path
          d="M8 54l14-14v44H15q-7 0-7-7zM26 34h20v50H26zM50 44h14v40H50zM67 28h15v49q0 7-7 7h-8z"
          fill="#74818d"
        />
        <path
          d="M30 40h4v5h-4zM38 40h4v5h-4zM30 51h4v5h-4zM71 36h4v5h-4zM71 47h4v5h-4zM54 52h4v5h-4z"
          fill="#ffd98a"
        />
        <path d="M8 74h74v3q0 7-7 7H15q-7 0-7-7z" fill="#eef2f4" />
        {[16, 24, 37, 48, 60, 74, 30, 66].map((x, i) => (
          <circle key={x} cx={x} cy={18 + ((i * 17) % 50)} r="1.5" fill="#fff" />
        ))}
        <path d="M0 98h90v22H0z" fill="#a63d2f" />
        <path d="M0 98h90v4H0z" fill="#c4523f" />
      </S>
    ),
  },
  {
    id: "dog",
    day: "Thu",
    alt: "A dog asleep on a couch",
    art: (
      <S bg="#d9d2c0">
        <path d="M0 44h90v76H0z" fill="#5d7a66" />
        <path d="M0 78h90v42H0z" fill="#6f8f79" />
        <path d="M44 78v42" stroke="#5d7a66" strokeWidth="2" />
        <path d="M14 92q0-22 27-22 32 0 34 18 1 10-10 10H22q-8 0-8-6z" fill="#e2b676" />
        <ellipse cx="25" cy="86" rx="14" ry="11" fill="#edc98f" />
        <path d="M27 76q11-1 9 15-7 1-10-6z" fill="#a96f35" />
        <circle cx="12.5" cy="87" r="2.4" fill="#2b211a" />
        <path d="M18 82q3 2 5 0" stroke="#2b211a" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <path d="M74 90q9 0 8-9" stroke="#e2b676" strokeWidth="5" fill="none" strokeLinecap="round" />
      </S>
    ),
  },
  {
    id: "dinner",
    day: "Fri",
    alt: "Dinner table seen from above",
    art: (
      <S bg="#7c2f27">
        <path d="M0 0h90v120H0z" fill="#8f3a2f" />
        <circle cx="45" cy="58" r="23" fill="#24333a" />
        <circle cx="45" cy="58" r="18" fill="#d97b35" />
        <path d="M33 56q6-7 12 0t12 0M33 63q6-7 12 0t12 0" stroke="#f6dfa8" strokeWidth="2.5" fill="none" />
        <circle cx="52" cy="50" r="5" fill="#fff6e2" />
        <circle cx="52" cy="50" r="2.5" fill="#f0a52b" />
        <circle cx="13" cy="16" r="14" fill="#f3ead9" />
        <circle cx="80" cy="102" r="16" fill="#f3ead9" />
        <circle cx="80" cy="102" r="10" fill="#7fa05a" />
        <circle cx="77" cy="18" r="8" fill="#e9c98c" />
        <path d="M12 82l14 26M17 80l14 26" stroke="#e9c98c" strokeWidth="2.5" strokeLinecap="round" />
      </S>
    ),
  },
  {
    id: "lake",
    day: "Sat",
    alt: "The sun going down over a frozen lake",
    art: (
      <S bg="#f0a77a">
        <path d="M0 0h90v28H0z" fill="#6f7fa6" />
        <path d="M0 28h90v16H0z" fill="#c99aa0" />
        <circle cx="58" cy="61" r="11" fill="#fff0c9" />
        <path d="M0 63l18-7 20 5 22-3 30 6v8H0z" fill="#4b4a63" />
        <path d="M0 70h90v50H0z" fill="#d8c3c4" />
        <path d="M50 74h18M46 82h25M52 91h13" stroke="#fff0c9" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M20 88v-11" stroke="#2b2a38" strokeWidth="5" strokeLinecap="round" />
        <circle cx="20" cy="70" r="3.4" fill="#2b2a38" />
      </S>
    ),
  },
];
