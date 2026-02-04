"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import Button from "./ui/button";
import { MoveRight } from "lucide-react";
import HamburgerIcon from "./ui/hamburger-icon";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

const navItems = [
  { id: 1, name: "Home", href: "/" },
  { id: 2, name: "My Works", href: "/works" },
  { id: 3, name: "Commissions", href: "/commissions" },
  { id: 4, name: "Partnership", href: "/partnership" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNavScrolled, setIsNavScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsNavScrolled(true);
      } else {
        setIsNavScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`w-full px-6 fixed top-6 left-1/2 -translate-x-1/2 max-w-360 z-999999`}
    >
      <div
        className={`flex justify-between relative items-center w-full transition-all  duration-200  ${
          isNavScrolled
            ? "bg-white text-secondary  border border-accent"
            : "bg-secondary text-main"
        }  rounded-full py-4 px-8`}
      >
        <h1 className="font-bebas  text-lg block lg:hidden">DEREZA</h1>
        <ul className="lg:flex flex-row font-bebas  gap-6 hidden ">
          {navItems.map((item) => (
            <li
              key={item.id}
              className="group/nav-item relative overflow-visible"
            >
              <span className="w-0 h-0.5  z-50 bg-accent absolute left-0 bottom-0.5 group-hover/nav-item:w-full transition-all duration-150"></span>
              <a href={item.href}>{item.name}</a>
            </li>
          ))}
        </ul>
        <button
          id="hamburger-menu-icon"
          className="flex flex-row lg:hidden "
          onClick={() => {
            setIsMenuOpen(!isMenuOpen);
          }}
        >
          <HamburgerIcon
            color={isNavScrolled ? "#3b393c" : "#ffffff"}
            className={`transition-all duration-150 ${isMenuOpen ? "" : ""}`}
          />

          <HamburgerIcon
            color={isNavScrolled ? "#3b393c" : "#ffffff"}
            className={`transition-all duration-150 ${isMenuOpen ? "scale-x-[-1] -ml-5.5" : "-ml-3"}`}
          />
        </button>
        <Link href="https://x.com/Revernry">
          <Button className="hidden lg:inline-flex group/button">
            Contact
            <MoveRight className="group-hover/button:translate-x-2 transition-all duration-200" />
          </Button>
        </Link>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.ul
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              key="MobileNavBar"
              className="flex flex-col origin-top rounded-3xl text-secondary bg-white shadow-secondary/20 shadow-2xl py-6 mt-4 px-6 w-full absolute top-full right-0  font-bebas gap-6 lg:hidden "
            >
              {navItems.map((item) => (
                <li
                  key={item.id}
                  className="group/nav-item relative overflow-visible w-fit "
                >
                  <span className="w-0 h-0.5  z-50 bg-accent  absolute left-0 bottom-0.5 group-hover/nav-item:w-full transition-all duration-150"></span>
                  <Link href={item.href} className="w-full">
                    {item.name}
                  </Link>
                </li>
              ))}
              <Link href="https://x.com/Revernry">
                <Button className="lg:hidden inline-flex group/button rounded-xl after:rounded-2xl">
                  Contact
                  <MoveRight className="group-hover/button:translate-x-2 transition-all duration-200" />
                </Button>
              </Link>
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
