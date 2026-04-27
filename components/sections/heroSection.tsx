'use client';

// import Lottie from "lottie-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import { AtIcon, CircleArrowRightIcon, TelegramPlaneIcon } from "../icons";
import { GithubBrand, InstagramBrand } from "../icons/brand";
// import profileAnimation from "@/public/landing/welcome.json";

export function HeroSection() {
    const authorImage = '/landing/author_dark.jpg';
    return (
        <div className="relative isolate max-w-4xl w-full mx-auto text-foreground flex flex-col space-y-6 sm:space-y-12 my-0 sm:my-14 p-6 overflow-hidden border-b border-divider">
            <div className="relative z-10 grid sm:gap-4 grid-cols-1 sm:grid-cols-2">
                <>
                    <div className="w-full">
                        {/* Gradient border + floating badges wrapper */}
                        <div className="relative w-fit mx-auto max-sm:mb-10">

                            {/* Animated gradient ring */}
                            <div className="
                                p-[3px] rounded-full
                                bg-gradient-to-tr from-primary via-sky-400 to-primary
                                w-40 h-40 sm:w-70 sm:h-70
                            ">
                                <div className="w-full h-full rounded-full bg-background">
                                    <Image
                                        src={authorImage}
                                        alt="Hero Image"
                                        priority
                                        width={400}
                                        height={600}
                                        className="w-full h-full object-cover rounded-full"
                                    />
                                </div>
                            </div>

                            {/* Floating badge – React (top-right) */}
                            <div className="
                                absolute -top-4 -right-6 sm:-top-2
                                flex items-center gap-1.5
                                bg-muted
                                rounded-2xl
                                px-3 py-1.5 shadow-lg
                                animate-float-a
                                text-xs sm:text-sm font-semibold
                            ">
                                <span className="text-sky-500 text-lg">⚛</span>
                                <span>React</span>
                            </div>

                            {/* Floating badge – Next.js (bottom-right) */}
                            <div className="
                                absolute -bottom-4 right-4
                                flex items-center gap-1.5
                                bg-muted
                                rounded-2xl
                                px-3 py-1.5 shadow-lg
                                animate-float-b
                                text-xs sm:text-sm font-semibold
                            ">
                                <span>▲</span>
                                <span>Next.js</span>
                            </div>

                            {/* Floating badge – Node.js (bottom-left) */}
                            <div className="
                                absolute bottom-1/2 -left-4
                                flex items-center gap-1.5
                                bg-muted
                                rounded-2xl
                                px-3 py-1.5 shadow-lg
                                animate-float-c
                                text-xs sm:text-sm font-semibold
                            ">
                                <span className="text-[#8CC84B]">⬡</span>
                                <span>Node.js</span>
                            </div>
                        </div>
                    </div>
                </>
                <div>
                    <div className="w-full relative inline-block font-mono max-sm:text-center">
                        <h1 className="text-2xl">Hi, i{"'"}m <span className="text-primary font-semibold text-xl">David Alagwu!</span></h1>
                    </div>
                    <div className="mt-4">
                        <p className="text-xl mb-8 max-sm:text-center">A passionate software developer specializing in building exceptional digital experiences.</p>
                        <div className="flex items-center space-x-3 max-sm:justify-center">
                            <Link href={"#"} className="hover:text-primary duration-300 transition-all hover:scale-105">
                                <InstagramBrand className="w-8 h-8" />
                            </Link>
                            <Link href={"#"} className="hover:text-primary duration-300 transition-all hover:scale-105">
                                <GithubBrand className="w-8 h-8" />
                            </Link>
                            <Link href={"#"} className="hover:text-primary duration-300 transition-all hover:scale-105 flex items-center space-x-1">
                                <AtIcon className="w-6 h-6" />
                                <span>alagwudavid@gmail.com</span>
                            </Link>
                        </div>
                        <div className="flex flex-wrap gap-4 mt-8 max-sm:justify-center">
                            <Button variant="primary" size="sm">
                                <TelegramPlaneIcon />
                                Let{"'"}s talk
                            </Button>
                            <Button variant="super" size="sm">
                                <CircleArrowRightIcon />
                                Download CV
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}