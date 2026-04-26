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
    const waveCount = 5;
    const waveAmplitude = 2.8;
    const outerBaseRadius = 47;
    const innerRadius = 39;
    const pointCount = 220;
    const wavePoints = Array.from({ length: pointCount + 1 }, (_, i) => {
        const theta = (i / pointCount) * Math.PI * 2;
        const radius = outerBaseRadius + waveAmplitude * Math.sin(waveCount * theta);
        return {
            x: 50 + radius * Math.cos(theta),
            y: 50 + radius * Math.sin(theta),
        };
    });
    const outerPath = wavePoints
        .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
        .join(' ');
    const innerPath = `M ${50 + innerRadius} 50 A ${innerRadius} ${innerRadius} 0 1 0 ${50 - innerRadius} 50 A ${innerRadius} ${innerRadius} 0 1 0 ${50 + innerRadius} 50 Z`;
    const ringPath = `${outerPath} Z ${innerPath}`;

    return (
        <div className="relative isolate max-w-4xl w-full mx-auto text-foreground flex flex-col space-y-6 sm:space-y-12 my-0 sm:my-14 p-6 overflow-hidden border-b border-divider">
            <div className="relative z-10 grid sm:gap-4 grid-cols-1 sm:grid-cols-2">
                <>
                    <div className="w-full">
                        <div className="wavyFrame max-sm:mb-10 mx-auto">
                            <div className="wavyBorderSpin" aria-hidden="true">
                                <svg
                                    className="wavyBorder"
                                    viewBox="0 0 100 100"
                                >
                                    <defs>
                                        <linearGradient id="heroWaveGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#89F336" />
                                            <stop offset="100%" stopColor="#B9E442" />
                                        </linearGradient>
                                    </defs>
                                    <path d={ringPath} fill="url(#heroWaveGradient)" fillRule="evenodd" />
                                </svg>
                            </div>
                            <div className="wavyImage">
                                <Image
                                    src={authorImage}
                                    alt="Hero Image"
                                    priority
                                    width={400}
                                    height={600}
                                    className="w-full h-full object-cover"
                                />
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

            <style jsx>{`
                .wavyFrame {
                    --size: clamp(10rem, 30vw, 17.5rem);
                    --ring: 0.95rem;

                    position: relative;
                    width: var(--size);
                    aspect-ratio: 1;
                }

                .wavyBorderSpin {
                    position: absolute;
                    inset: 0;
                    animation: heroSpin 20s linear infinite;
                }

                .wavyBorder {
                    width: 100%;
                    height: 100%;
                    transform-origin: center;
                    transform-box: fill-box;
                    transition: transform 300ms ease;
                    filter: drop-shadow(0 0 12px rgba(224, 35, 111, 0.35));
                }

                .wavyImage {
                    position: absolute;
                    inset: var(--ring);
                    border-radius: 9999px;
                    overflow: hidden;
                }

                .wavyFrame:hover {
                    cursor: pointer;
                }

                .wavyFrame:hover .wavyBorder {
                    transform: scale(0.95);
                    transition: transform 100ms ease;
                }

                @keyframes heroSpin {
                    to {
                        transform: rotate(360deg);
                    }
                }
            `}</style>
        </div>
    );
}