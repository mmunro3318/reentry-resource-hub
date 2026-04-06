"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const fullMapping = {
    dark: "/images/logo-dark.png",
    light: "/images/logo-light.png",
    yass: "/images/logo-yass.png",
};

const iconMapping = {
    dark: "/images/icon-dark.png",
    light: "/images/icon-light.png",
    yass: "/images/icon-yass.png",
};

export default function Logo({ collapsed = false }) {
    const [theme, setTheme] = useState("dark");
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        const root = document.documentElement;
        const initialTheme = root.getAttribute("data-theme") || "dark";
        setTheme(fullMapping[initialTheme] ? initialTheme : "dark");

        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === "data-theme") {
                    const newTheme = root.getAttribute("data-theme");
                    setTheme(fullMapping[newTheme] ? newTheme : "dark");
                    setImageError(false);
                }
            });
        });

        observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
        return () => observer.disconnect();
    }, []);

    const mapping = collapsed ? iconMapping : fullMapping;
    const imageSrc = mapping[theme] || mapping.dark;

    return (
        <Link href="/" className="flex items-center justify-center p-2">
            {imageError ? (
                <span className="font-bold text-xl tracking-tight">Re-Agents</span>
            ) : (
                <img
                    src={imageSrc}
                    alt="Re-Agents"
                    className={`transition-all duration-200 object-contain ${collapsed ? "h-10 w-10" : "h-[15vh] w-auto"
                        }`}
                    onError={() => setImageError(true)}
                />
            )}
        </Link>
    );
}
