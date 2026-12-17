// Small line-icon set (replaces emojis so the site looks consistent on every phone and browser).
const P = {
  shield: <><path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6l8-3z" /><path d="M8.500 12l2.500 2.500 4.500-5" /></>,
  car: <><path d="M5 16V11l1.800-4.200A2 2 0 0 1 8.600 5.500h6.800a2 2 0 0 1 1.800 1.300L19 11v5" /><path d="M3.500 16h17v2.500a1 1 0 0 1-1 1H17a1 1 0 0 1-1-1V17.500H8V18.500a1 1 0 0 1-1 1H4.500a1 1 0 0 1-1-1V16z" /><circle cx="7.500" cy="13" r=".6" /><circle cx="16.500" cy="13" r=".6" /></>,
  route: <><circle cx="6" cy="18" r="2.200" /><circle cx="18" cy="6" r="2.200" /><path d="M8.200 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.800" /></>,
  handshake: <><path d="M3 11l4-3.500 4 1.500 3-1.500 4 3" /><path d="M21 11l-5.500 5.500a2 2 0 0 1-2.800 0L11 15" /><path d="M3 11l5.500 5.500a2 2 0 0 0 2.800 0" /></>,
  user: <><circle cx="12" cy="8" r="3.500" /><path d="M5 20c.8-3.600 3.600-5.500 7-5.500s6.200 1.900 7 5.500" /></>,
  phone: <><path d="M5 4h3.500l1.500 4-2 1.500a11 11 0 0 0 5.500 5.500L15 13l4 1.500V18a2 2 0 0 1-2 2A13 13 0 0 1 3 6a2 2 0 0 1 2-2z" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.500 7l8.500 6 8.500-6" /></>,
  pin: <><path d="M12 21s-6.500-5.800-6.500-11A6.500 6.500 0 0 1 18.500 10C18.500 15.200 12 21 12 21z" /><circle cx="12" cy="10" r="2.300" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.500 2" /></>,
  sparkle: <><path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800L12 3z" /><path d="M18.500 16l.7 1.800 1.800.7-1.800.7-.7 1.800-.7-1.800-1.800-.7 1.800-.7z" /></>,
  camera: <><path d="M4 8h3l1.500-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" /><circle cx="12" cy="13" r="3.500" /></>,
  chat: <><path d="M20 12a8 8 0 0 1-11.800 7L4 20l1.200-3.800A8 8 0 1 1 20 12z" /></>,
  seat: <><path d="M7 4h5a2 2 0 0 1 2 2v7H8a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1z" /><path d="M6 13l-1 5h10l1.500-5" /><path d="M14 11h3a2 2 0 0 1 2 2v5" /></>,
  snow: <><path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9" /></>,
  fuel: <><path d="M5 20V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v15" /><path d="M3.500 20h12M14 9h2.500a1.500 1.500 0 0 1 1.500 1.500v5a1.500 1.500 0 0 0 3 0V8l-2.500-2.500" /><path d="M7.500 8h3" /></>,
  check: <><path d="M5 12.500l4.500 4.500L19 7.500" /></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  calendar: <><rect x="3.500" y="5" width="17" height="15" rx="2" /><path d="M3.500 10h17M8 3v4M16 3v4" /></>,
  wallet: <><path d="M4 7.500A2.500 2.500 0 0 1 6.500 5H18v3" /><rect x="3.500" y="8" width="17" height="11.500" rx="2" /><circle cx="16.500" cy="13.700" r="1" /></>,
  star: <><path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.800L12 16.800 6.800 19.600l1-5.800L3.500 9.700l5.900-.8L12 3.500z" /></>,
};

export default function Icon({ name, size = 22, className = "", strokeWidth = 1.7 }) {
  return (
    <svg className={"ico " + className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {P[name] || P.route}
    </svg>
  );
}
