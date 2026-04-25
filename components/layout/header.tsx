import Link from 'next/link'
import React from 'react'
import ThemeToggle from './themeToggle'

const navItems = [
  { id: 1, name: 'Services', href: '#' },
  { id: 2, name: 'Projects', href: '#' },
  { id: 3, name: 'Blog', href: '#' },
]
export function Logo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="100"
      height="100"
      viewBox="0 0 22.04 22.02"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        shapeRendering: "geometricPrecision",
        textRendering: "geometricPrecision",
        // imageRendering: "optimizeQuality",
        fillRule: "evenodd",
        clipRule: "evenodd",
      }}
      {...props}
    >
      <path
        fill="lime"
        d="M12.27 9.17c0.61,0.53 0.74,0.78 1.3,1.35 0.47,0.49 1.5,2.06 1.87,2.71 0.35,0.6 1.18,2.53 1.36,3.24 0.39,1.57 0.71,2.84 0.71,4.51 0.16,-0.08 0.3,-0.12 0.48,-0.21 0.17,-0.07 0.26,-0.12 0.42,-0.21 0.88,-0.43 1.56,-1.03 2.05,-1.91 0.84,-1.52 1.21,-3.28 1.42,-5.13 0.13,-1.08 0.06,-1.26 0.12,-1.89 0.1,-1.21 -0.01,-0.84 -0.01,-1.84 0.01,-0.83 -0.26,-2.68 -0.47,-3.49 -0.67,-2.69 -1.3,-4.23 -3.93,-5.26 -3.25,-1.27 -8.15,-1.3 -11.45,-0.5 -0.67,0.17 -1.39,0.36 -2,0.63 -0.83,0.37 -1.01,0.5 -1.63,1.02 -0.23,0.19 -0.16,0.12 -0.35,0.34 -0.35,0.43 -0.49,0.65 -0.76,1.19 -0.09,0.18 -0.15,0.28 -0.23,0.47 -0.17,0.39 -0.18,0.29 -0.01,0.35 0.2,0.07 0.95,0 1.24,0.04 1.28,0.17 2.56,0.46 3.77,0.87 0.21,0.08 0.27,0.1 0.47,0.17 0.94,0.33 1.82,0.77 2.68,1.28 0.72,0.42 0.89,0.57 1.53,1.05l1.11 0.9c0.12,0.12 0.19,0.21 0.31,0.32z"
      />
      <path
        fill="white"
        d="M12.59 10.4c-1.25,-1.3 -1.95,-1.94 -3.61,-2.93 -0.36,-0.22 -0.49,-0.35 -0.95,-0.55 -0.51,-0.22 -0.78,-0.4 -1.39,-0.61 -1.56,-0.55 -1.58,-0.57 -3.13,-0.89 -0.86,-0.18 -2.36,-0.2 -2.71,-0.28l-0.16 0.7c-0.4,1.74 -0.37,1.83 -0.57,3.61l-0.07 1.6c1.04,0 2.22,0.04 3.18,0.32 1.46,0.42 2.78,1.02 3.95,1.97 1.27,1.03 2.44,2.58 3.03,4.08 0.12,0.31 0.26,0.63 0.36,0.96 0.3,0.91 0.59,2.88 0.39,3.64l1.66 -0.07c0.47,-0.05 1.03,-0.11 1.5,-0.16 0.99,-0.11 2.6,-0.56 2.81,-0.58l-0.15 -1.85c-0.4,-3.05 -1.4,-5.44 -3.23,-7.86l-0.68 -0.81c-0.1,-0.13 -0.11,-0.16 -0.23,-0.29z"
      />
      <path
        fill="lime"
        d="M8.56 15.81c-0.81,-1.03 -1.08,-1.39 -2.26,-2.27 -0.53,-0.41 -1.53,-0.97 -2.2,-1.19 -1.86,-0.61 -2.09,-0.61 -4.04,-0.61l0 0.17c0,2.37 0.61,5.92 2.29,7.76 0.08,0.09 0.22,0.2 0.34,0.29 0.28,0.25 0.83,0.55 1.18,0.72 1.62,0.82 4.54,1.28 6.41,1.28 0,-1.79 -0.09,-3.13 -0.9,-4.73 -0.19,-0.37 -0.57,-1.12 -0.82,-1.42z"
      />
    </svg>
  );
}
export function Header() {
  return (
    <nav className="max-w-4xl w-full mx-auto text-foreground flex justify-between items-center">
      <div>
        <Logo className='h-10 w-10'/>
      </div>

      <div className="flex items-center gap-3">
        <ul className="flex space-x-4">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link href={item.href} className="text-lg relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-primary after:rounded-full after:scale-x-0 after:origin-center after:transition-transform after:duration-300 hover:after:scale-x-100 hover:text-primary">
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
        <ThemeToggle />
      </div>
    </nav>
  )
}

export default Header