const strokes = {
  up: 'M12 21V4m-7 7 7-7 7 7',
  sound: 'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8M19 5q7 7 0 14',
  silent: 'M2 9h4l6-5v16l-6-5H2z M16 9l6 6m0-6-6 6',
  moon: 'M20.8 14a9 9 0 0 1-11-11A9.2 9.2 0 1 0 20.8 14ZM17 2v6m-3-3h6',
  sun: 'M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  menu: 'M2 7h20M2 16h20',
  close: 'M5 5l14 14M19 5 5 19',
  map: 'm2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17m6-14v17',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0ZM9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0Z',
  down: 'M12 3v17m-7-7 7 7 7-7',
  arrow: 'M5 19 19 5M6 5h13v13',
  right: 'M3 12h17m-7-7 7 7-7 7',
  mail: 'M2 5h20v14H2zM2 6l10 8 10-8',
  download: 'M12 2v13M6 9l6 6 6-6M3 15v6h18v-6',
  chat: 'M3 12a9 9 0 1 1 4 7.5L2 21l1.6-5.7Q3 14 3 12ZM8 10h8m-8 4h5',
  compass: 'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0Zm14-5-2 7-7 3 3-8z',
}
export function Icon({ name, size = 21 }: { name: keyof typeof strokes; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={strokes[name]} />
    </svg>
  )
}
