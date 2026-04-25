'use client';

import Image from "next/image";
import Header from "../layout/header";
import Link from "next/link";

export function HeroSection() {
    const authorImage = '/landing/author_dark.jpg';

    return (
        <div className="relative isolate max-w-4xl w-full mx-auto h-125 text-foreground flex flex-col space-y-6 sm:space-y-12 p-6 overflow-hidden border-b border-divider">
            <Image
                src={authorImage}
                alt="Hero Image"
                priority
                width={400}
                height={600}
                className="absolute inset-0 z-0 opacity-45 object-cover max-sm:mx-auto"
            />
            {/* <div className="-msm:hidden absolute inset-0 z-0 bg-black/60" /> */}
            <div className="relative z-10 sm:mt-12">
                <Header />
            </div>
            <div className="relative z-10 grid gap-4 grid-cols-1 sm:grid-cols-2">
                <>
                    <div className="mt-8">
                    </div>
                </>
                <div>
                    <div className="relative inline-block font-mono mb-4">
                        <h1 className="text-2xl">Hi, i{"'"}m <span className="text-primary font-semibold text-xl">David Alagwu!</span></h1>
                    </div>
                    <div className="mt-4">
                        <p className="text-xl mb-8">A passionate software developer specializing in building exceptional digital experiences.</p>
                        <div className="flex items-center space-x-3">
                            <Link href={"#"} className="hover:text-primary duration-300 transition-all hover:scale-105">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" className="w-8 h-8" viewBox="0 0 24 24"><path fill="currentColor" d="M16 7a1 1 0 1 1 2 0a1 1 0 0 1-2 0" /><path fill="currentColor" fillRule="evenodd" d="M12 7.25a4.75 4.75 0 1 0 0 9.5a4.75 4.75 0 0 0 0-9.5M8.75 12a3.25 3.25 0 1 1 6.5 0a3.25 3.25 0 0 1-6.5 0" clipRule="evenodd" /><path fill="currentColor" fillRule="evenodd" d="M17.258 2.833a47.7 47.7 0 0 0-10.516 0c-2.012.225-3.637 1.81-3.873 3.832a46 46 0 0 0 0 10.67c.236 2.022 1.86 3.607 3.873 3.832a47.8 47.8 0 0 0 10.516 0c2.012-.225 3.637-1.81 3.873-3.832a46 46 0 0 0 0-10.67c-.236-2.022-1.86-3.607-3.873-3.832m-10.35 1.49a46.2 46.2 0 0 1 10.184 0c1.33.15 2.395 1.199 2.55 2.517a44.4 44.4 0 0 1 0 10.32a2.89 2.89 0 0 1-2.55 2.516a46.2 46.2 0 0 1-10.184 0a2.89 2.89 0 0 1-2.55-2.516a44.4 44.4 0 0 1 0-10.32a2.89 2.89 0 0 1 2.55-2.516" clipRule="evenodd" /></svg>
                            </Link>
                            <Link href={"#"} className="hover:text-primary duration-300 transition-all hover:scale-105">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" className="w-8 h-8" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2" /></svg>
                            </Link>
                            <Link href={"#"} className="hover:text-primary duration-300 transition-all hover:scale-105 flex items-center space-x-1">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M20 12a8 8 0 1 0-3.562 6.657l1.11 1.664A9.95 9.95 0 0 1 12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10v1.5a3.5 3.5 0 0 1-6.396 1.966A5 5 0 1 1 15 8h2v5.5a1.5 1.5 0 0 0 3 0zm-8-3a3 3 0 1 0 0 6a3 3 0 0 0 0-6" /></svg>
                                <span>alagwudavid@gmail.com</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}