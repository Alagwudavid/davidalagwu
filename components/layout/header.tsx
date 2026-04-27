"use client"
import Link from 'next/link'
import React from 'react'
import dynamic from 'next/dynamic'

const ThemeToggle = dynamic(() => import('./themeToggle'), { ssr: false })
const navItems = [
  { id: 1, name: 'Services', href: '#' },
  { id: 2, name: 'Portfolio', href: '#' },
  { id: 3, name: 'Blog', href: '#' },
]
export function Logo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="100"
      height="100"
      viewBox="0 0 62.45 62.45"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        shapeRendering: "geometricPrecision",
        textRendering: "geometricPrecision",
        fillRule: "evenodd",
        clipRule: "evenodd",
      }}
      {...props}
    >
      <g>
        <path fill="currentColor" className='text-primary' d="M0 31.19c0,5.05 0.61,9.8 1.63,13.9 0.85,3.42 1.22,4.29 2.63,7.07 1.1,2.17 2.67,3.84 4.67,5.17 0.38,0.26 0.67,0.48 1.13,0.72 0.49,0.26 0.84,0.49 1.29,0.71l2.75 1.09c11.28,3.7 27.38,3.73 38.14,-1.7 1.36,-0.68 2.4,-1.5 3.45,-2.55 0.32,-0.32 0.63,-0.58 0.92,-0.92l2.24 -3.61c0.21,-0.43 0.33,-0.86 0.53,-1.31 3.78,-8.71 3.82,-23.09 1.49,-32.47 -0.41,-1.62 -1.22,-4.33 -1.99,-5.85 -1.08,-2.15 -2.28,-4.03 -4.12,-5.57 -0.36,-0.3 -0.82,-0.57 -1.19,-0.81 -1.62,-1.08 -3.33,-1.92 -5.17,-2.52 -10.72,-3.52 -26.69,-3.57 -36.95,1.04 -1.94,0.87 -4.19,2.51 -5.56,4.13 -1.21,1.44 -2.03,3.22 -2.77,4.92 -2.12,4.9 -3.12,12.91 -3.12,18.56z"/>
        <polygon fill="black" points="49.65,12.8 49.65,49.65 12.8,49.65 12.8,25.08 25.08,25.08 25.08,37.37 37.37,37.37 37.37,25.08 25.08,25.08 25.08,12.8 "/>
      </g>
    </svg>
  );
}
export function Header() {
  return (
    <nav className="container w-full mx-auto sm:h-16 px-6 py-3">
      <div className="w-full mx-auto text-foreground flex flex-col items-start sm:flex-row sm:justify-between sm:items-center">
        <div className='flex items-center gap-2'>
          <Logo className='h-10 w-10' />
          <div className='flex flex-col leading-3 text-sm font-bold select-none'>
            <span>avid</span>
            <span>alagwu</span>
          </div>
        </div>
        <ul className="flex space-x-4">
          {navItems.map((item) => (
            <li key={item.id} className='flex items-center'>
              <Link href={item.href} className="text-base relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-primary after:rounded-full after:scale-x-0 after:origin-center after:transition-transform after:duration-300 hover:after:scale-x-100 hover:text-primary uppercase">
                {item.name}
              </Link>
            </li>
          ))}
          <ThemeToggle />
        </ul>
      </div>
    </nav>
  )
}

export default Header