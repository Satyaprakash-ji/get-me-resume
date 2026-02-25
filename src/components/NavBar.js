"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signIn, signOut } from "next-auth/react";
import { FileText } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const NAV_LINKS = [
    { name: "Create Resume", path: "/create-resume" },
    { name: "Resume Score", path: "/resume-score" },
    { name: "Resume Analysis", path: "/resume-analysis" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
];

export default function NavBar() {
    const { data: session } = useSession();
    const pathname = usePathname();

    return (
        <nav className="fixed top-0 w-full z-50 dark:bg-transparent backdrop-blur-xl dark:backdrop-blur-none border-b border-gray-200 dark:border-none shadow-none transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center gap-10">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="p-2 bg-indigo-500/10 rounded-xl group-hover:bg-indigo-500/20 transition-colors">
                                <FileText className="text-indigo-400 group-hover:text-indigo-300 transition-colors" size={24} />
                            </div>
                            <span className="text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-indigo-600 to-gray-500 dark:from-white dark:via-indigo-100 dark:to-gray-400">Get Me Resume</span>
                        </Link>

                        <div className="hidden md:block">
                            <div className="flex items-center space-x-1">
                                {NAV_LINKS.map((link) => {
                                    const isActive = pathname === link.path;
                                    return (
                                        <Link
                                            key={link.path}
                                            href={link.path}
                                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
                                                ${isActive
                                                    ? "bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.2)]"
                                                    : "text-gray-300 dark:text-gray-100 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5"
                                                }
                                            `}
                                        >
                                            {link.name}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                        {session ? (
                            <div className="flex items-center gap-4">
                                {session.user?.image && (
                                    <img src={session.user.image} alt={session.user.name} className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700" />
                                )}
                                <span className="text-gray-600 dark:text-gray-300 text-sm font-medium hidden sm:block">{session.user?.name}</span>
                                <button
                                    onClick={() => signOut()}
                                    className="px-4 py-2 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 text-sm font-medium transition-colors border border-red-500/20 ml-2"
                                >
                                    Sign Out
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={() => signIn("google")}
                                className="px-5 py-2 rounded-full bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200 text-sm font-semibold transition-colors flex items-center gap-2"
                            >
                                <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 18 19">
                                    <path fillRule="evenodd" d="M8.842 18.083a8.8 8.8 0 0 1-8.65-8.948 8.841 8.841 0 0 1 8.8-8.652h.153a8.464 8.464 0 0 1 5.7 2.257l-2.193 2.038A5.27 5.27 0 0 0 9.09 3.4a5.882 5.882 0 0 0-.2 11.76h.124a5.091 5.091 0 0 0 5.248-4.057L14.3 11H9V8h8.34c.066.543.095 1.09.088 1.636-.086 5.053-3.463 8.449-8.4 8.449l-.186-.002Z" clipRule="evenodd" />
                                </svg>
                                Sign In
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
