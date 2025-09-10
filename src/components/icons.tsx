import type { SVGProps } from "react"

export const Icons = {
  drone: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 12s2.5-8 4.5-8 4.5 8 4.5 8-2.5 8-4.5 8-4.5-8-4.5-8Z" />
      <path d="M12 12s-2.5-8-4.5-8-4.5 8-4.5 8 2.5 8 4.5 8 4.5-8 4.5-8Z" />
      <path d="M12 12v-2" />
      <path d="m9 10.5 1.5-1" />
      <path d="m15 10.5-1.5-1" />
      <path d="M12 12v2" />
      <path d="m9 13.5 1.5 1" />
      <path d="m15 13.5-1.5 1" />
    </svg>
  ),
}
