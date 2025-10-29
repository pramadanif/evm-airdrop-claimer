"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { connectWallet, disconnectWallet } from "@/utils/wallet";

export default function Navbar() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  // Cek apakah wallet sudah terhubung saat mount (opsional)
  useEffect(() => {
    const savedAddress = typeof window !== "undefined" ? localStorage.getItem("walletAddress") : null;
    if (savedAddress) {
      setWalletAddress(savedAddress);
    }
  }, []);

  const handleConnect = async () => {
    try {
      const { address } = await connectWallet();
      setWalletAddress(address);
      localStorage.setItem("walletAddress", address); // opsional: simpan sementara
      setIsMenuOpen(false);
    } catch (error) {
      console.error("Failed to connect wallet:", error);
    }
  };

  const handleDisconnect = async () => {
    await disconnectWallet();
    setWalletAddress(null);
    localStorage.removeItem("walletAddress");
    setIsMenuOpen(false);
  };

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Check Eligibility", href: "/check-eligibility" },
    { name: "Claim", href: "/claim" },
  ];

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-2xl bg-white/5 border-b border-white/10 shadow-lg shadow-black/20"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 50%, rgba(255,255,255,0.02) 100%)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2" onClick={() => setIsMenuOpen(false)}>
            <motion.span
              whileHover={{ scale: 1.08, textShadow: "0 0 20px rgba(139, 92, 246, 0.8)" }}
              className="text-xl sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
            >
              Spacie
            </motion.span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <motion.div
                key={item.href}
                whileHover={{ y: -2, scale: 1.02 }}
                className="relative"
              >
                <Link
                  href={item.href}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    pathname === item.href
                      ? "text-white"
                      : "text-gray-200 hover:text-indigo-200"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
                {pathname === item.href && (
                  <motion.div
                    layoutId="activeLink"
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.div>
            ))}
          </div>

          {/* Wallet Button (Desktop) */}
          <div className="hidden md:block">
            {walletAddress ? (
              <motion.button
                onClick={handleDisconnect}
                whileHover={{ scale: 1.04, boxShadow: "0 0 20px rgba(139, 92, 246, 0.5)" }}
                whileTap={{ scale: 0.98 }}
                className="relative px-4 py-2 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 text-white font-medium rounded-xl text-sm shadow-lg backdrop-blur-sm border border-purple-400/30 hover:shadow-purple-500/40 transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10">
                  {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-indigo-500/30 rounded-xl"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            ) : (
              <motion.button
                onClick={handleConnect}
                whileHover={{ scale: 1.04, boxShadow: "0 0 20px rgba(99, 102, 241, 0.5)" }}
                whileTap={{ scale: 0.98 }}
                className="px-5 py-2 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-white font-semibold rounded-xl shadow-md hover:shadow-indigo-500/40 transition-all duration-300 border border-indigo-400/30 backdrop-blur-sm overflow-hidden relative"
              >
                <span className="relative z-10">Connect Wallet</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-indigo-500/30 to-purple-500/30 rounded-xl"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-200 focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <motion.div
              animate={{ rotate: isMenuOpen ? 90 : 0 }}
              transition={{ duration: 0.3 }}
              className="w-6 h-6 flex items-center justify-center"
            >
              {isMenuOpen ? "✕" : "☰"}
            </motion.div>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, scaleY: 0 }}
              animate={{ opacity: 1, height: "auto", scaleY: 1 }}
              exit={{ opacity: 0, height: 0, scaleY: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="md:hidden overflow-hidden origin-top"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.04) 100%)',
                backdropFilter: 'blur(15px) saturate(150%)',
                WebkitBackdropFilter: 'blur(15px) saturate(150%)',
                borderTop: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <div className="py-4 space-y-4">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                  >
                    <Link
                      href={item.href}
                      className={`block px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                        pathname === item.href
                          ? "text-white bg-white/10"
                          : "text-gray-200 hover:text-indigo-200 hover:bg-white/5"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
                
                {/* Wallet Button di Mobile */}
                <motion.div
                  className="px-4 pt-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.3 }}
                >
                  {walletAddress ? (
                    <motion.button
                      onClick={handleDisconnect}
                      whileHover={{ scale: 1.03, boxShadow: "0 0 15px rgba(139, 92, 246, 0.4)" }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full px-4 py-2.5 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 text-white font-medium rounded-xl text-sm shadow-lg backdrop-blur-sm border border-purple-400/30 transition-all duration-300 overflow-hidden relative"
                    >
                      <span className="relative z-10">
                        {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                      </span>
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-indigo-500/30 rounded-xl"
                        initial={{ scale: 0, opacity: 0 }}
                        whileHover={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.button>
                  ) : (
                    <motion.button
                      onClick={handleConnect}
                      whileHover={{ scale: 1.03, boxShadow: "0 0 15px rgba(99, 102, 241, 0.4)" }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full px-4 py-2.5 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-white font-semibold rounded-xl shadow-md transition-all duration-300 border border-indigo-400/30 backdrop-blur-sm overflow-hidden relative"
                    >
                      <span className="relative z-10">Connect Wallet</span>
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-indigo-500/30 to-purple-500/30 rounded-xl"
                        initial={{ scale: 0, opacity: 0 }}
                        whileHover={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.button>
                  )}
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
