type LogoProps = {
  size?: number;
  className?: string;
  x?: number;
  y?: number;
};

export function Logo({ size = 44, className, x, y }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      x={x}
      y={y}
      viewBox="0 0 512 512"
      aria-hidden="true"
      className={className}
    >
      <path fill="#D9A826" d="M256 10L478 72V262C478 384 388 458 256 504C124 458 34 384 34 262V72Z" />
      <path fill="#201F61" d="M256 36L456 93V262C456 369 376 436 256 479C136 436 56 369 56 262V93Z" />
      <path fill="none" stroke="#FAEBB8" strokeWidth="4" d="M256 55L438 107V261C438 357 367 419 256 460C145 419 74 357 74 261V107Z" />
      <g transform="translate(256 258) scale(1.1) translate(-192 -164)">
        <g stroke="#201F61" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
          <path fill="#D9A826" d="M137 87c-8-29-30-47-56-43-24 3-40 21-40 44 0 27 19 45 43 45 21 0 37-15 37-33 0-16-11-27-26-28-14-1-26 9-27 22-1 11 6 19 16 19 8 0 14-5 14-12-5 4-11 4-14 0-3-4 0-10 5-12 7-2 13 3 13 10 0 10-8 17-18 17-15 0-26-11-26-26 0-16 12-29 28-31 17-2 30 9 36 28Z" />
          <path fill="#D9A826" d="M247 87c8-29 30-47 56-43 24 3 40 21 40 44 0 27-19 45-43 45-21 0-37-15-37-33 0-16 11-27 26-28 14-1 26 9 27 22 1 11-6 19-16 19-8 0-14-5-14-12 5 4 11 4 14 0 3-4 0-10-5-12-7-2-13 3-13 10 0 10 8 17 18 17 15 0 26-11 26-26 0-16-12-29-28-31-17-2-30 9-36 28Z" />
          <path fill="none" stroke="#FAEBB8" strokeWidth="3.5" d="M54 77c3-10 10-17 19-21m257 21c-3-10-10-17-19-21" />
        </g>
        <g stroke="#201F61" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
          <path fill="#FFFFFF" d="M111 150c-18-14-44-18-61-6-8 6-5 17 2 26 15 19 39 24 55 12 8-6 11-22 4-32Z" />
          <path fill="#FFFFFF" d="M273 150c18-14 44-18 61-6 8 6 5 17-2 26-15 19-39 24-55 12-8-6-11-22-4-32Z" />
          <path fill="#FAEBB8" stroke="none" d="M60 150c14-5 30-1 40 8 4 4 2 11-3 13-13 6-30-5-37-21Zm264 0c-14-5-30-1-40 8-4 4-2 11 3 13 13 6 30-5 37-21Z" />
        </g>
        <g stroke="#201F61" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
          <path fill="#35349A" d="M126 214c15-8 39-11 66-11 26 0 51 3 66 11 5 3 6 10 2 14-14 15-44 37-62 45-4 2-8 2-12 0-18-8-48-30-62-45-4-4-3-11 2-14Z" />
          <path fill="none" stroke="#8E8CD3" strokeWidth="3" d="M134 228c13 12 27 20 41 28m75-28c-13 12-27 20-41 28" />
          <path fill="#D9A826" strokeWidth="2.6" d="m192 235 3.7 7.5 8.3 1.2-6 5.8 1.4 8.3-7.4-3.9-7.4 3.9 1.4-8.3-6-5.8 8.3-1.2Z" />
        </g>
        <g stroke="#201F61" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
          <path fill="#FFFFFF" d="M192 67c9-14 34-13 46 2 18-3 34 6 42 22 14 8 20 24 17 41 7 12 10 26 6 38-2 11-8 20-15 26-5 15-20 25-36 26-12 10-31 13-47 10-9 4-18 4-27 0-16 3-35 0-47-10-16-1-31-11-36-26-7-6-13-15-15-26-4-12-1-26 6-38-3-17 3-33 17-41 8-16 24-25 42-22 12-15 37-16 47-2Z" />
          <path fill="#EEEEFA" stroke="none" d="M192 119c19-14 55-17 74 0 16 14 23 32 19 52-6 29-38 50-72 50h-42c-34 0-66-21-72-50-4-20 3-38 19-52 19-17 55-14 74 0Z" />
          <path fill="none" stroke="#D9D9F2" strokeWidth="3.5" d="M164 94c8 6 18 5 24-3 5 7 14 10 23 6" />
          <ellipse fill="#FAEBB8" stroke="none" cx="135" cy="174" rx="12" ry="6" />
          <ellipse fill="#FAEBB8" stroke="none" cx="249" cy="174" rx="12" ry="6" />
          <path fill="none" strokeWidth="4.6" d="M146 158c4-7 11-7 15 0m62 0c4-7 11-7 15 0" />
          <path fill="#35349A" stroke="none" d="M184 167c0-3 4-5 8-5s8 2 8 5c0 4-5 7-8 7s-8-3-8-7Z" />
          <path fill="none" strokeWidth="3.6" d="M182 181c5 7 15 7 20 0" />
        </g>
      </g>
    </svg>
  );
}
