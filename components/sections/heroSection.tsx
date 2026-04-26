'use client';

// import Lottie from "lottie-react";
import Image from "next/image";
import Header from "../layout/header";
import Link from "next/link";
import { Button } from "../ui/button";
import { AtIcon, CircleArrowRightIcon, TelegramPlaneIcon, WavyCheckIcon } from "../icons";
import { GithubBrand, InstagramBrand } from "../icons/brand";
// import profileAnimation from "@/public/landing/welcome.json";

export function HeroSection() {
    const authorImage = '/landing/author_dark.jpg';

    return (
        <div className="relative isolate max-w-4xl w-full mx-auto text-foreground flex flex-col space-y-6 sm:space-y-12 my-0 sm:my-14 p-6 overflow-hidden border-b border-divider">
            <div className="relative z-10 grid sm:gap-4 grid-cols-1 sm:grid-cols-2">
                <>
                    <div className="w-full">
                        <div className="relative w-40 h-40 max-sm:mb-10 sm:w-70 sm:h-70 rounded-full mx-auto overflow-hidden">
                            <Image
                                src={authorImage}
                                alt="Hero Image"
                                priority
                                width={400}
                                height={600}
                                className="object-cover"
                            />
                        </div>
                        {/* <Lottie animationData={profileAnimation} /> */}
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