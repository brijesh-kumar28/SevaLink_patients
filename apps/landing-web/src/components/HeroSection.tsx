'use client';

import { motion } from "framer-motion";
import { Button } from '@sevalink/ui';
import { Phone } from "lucide-react";
// import ambulanceVideo from "@/assets/ambulance-video.mp4";

export const HeroSection = () => {
    return (
        <section id="home" className="relative min-h-[90vh] flex items-center pt-20 bg-gradient-to-br from-background via-primary/5 to-secondary/5 overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute rounded-full -top-40 -right-40 w-80 h-80 bg-primary/10 blur-3xl" />
                <div className="absolute rounded-full -bottom-40 -left-40 w-80 h-80 bg-secondary/10 blur-3xl" />
            </div>

            <div className="container relative z-10 px-4 mx-auto lg:px-8">
                <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="order-2 text-center lg:text-left lg:order-1"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary"
                        >
                            <span className="w-2 h-2 text-red-600 rounded-full bg-primary animate-pulse" />
                            24/7 Emergency Service
                        </motion.div>

                        <h1 className="mb-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl xl:text-6xl">
                            Instant Emergency <br />
                            <span className="gradient-text">Ambulance Care</span>
                        </h1>

                        <p className="max-w-md mx-auto mb-8 text-lg text-muted-foreground lg:mx-0">
                            One click connects you to life-saving care. SevaLink ambulance arrives at your doorstep within minutes.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col justify-center gap-4 mb-6 sm:flex-row lg:justify-start">
                            <Button variant="default" size="lg" className="w-full transition-shadow shadow-lg sm:w-auto hover:shadow-xl">
                                BOOK NOW
                            </Button>
                            <Button variant="outline" size="lg" className="border-2 border-primary text-primary hover:bg-primary/10">
                                <Phone className="w-4 h-4 mr-2" />
                                +91 88829 78888
                            </Button>
                        </div>

                        {/* Trust indicators */}
                        <div className="flex items-center justify-center gap-6 text-sm lg:justify-start text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-secondary" />
                                <span>5 min avg response</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-primary" />
                                <span>50,000+ rescues</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right - Video Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative order-1 lg:order-2"
                    >
                        {/* Main Video Card */}
                        <div className="relative p-2 shadow-2xl bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl">
                            <div className="relative overflow-hidden rounded-2xl bg-card">
                                <video
                                    src="https://res.cloudinary.com/dk0z4ums3/video/upload/v1696118283/sevalink/ambulance_emergency_qr4mhs.mp4"
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="object-cover w-full aspect-video"
                                />
                            </div>
                        </div>

                        {/* Floating Stats Card */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5 }}
                            className="absolute p-4 border shadow-xl -bottom-4 -left-4 lg:-left-8 bg-card rounded-2xl border-border/50"
                        >
                            <div className="flex items-center gap-3">
                                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                                    <span className="text-2xl">🚑</span>
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-foreground">5 min</p>
                                    <p className="text-xs text-muted-foreground">Avg. Response</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating Status Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.7 }}
                            className="absolute px-4 py-2 rounded-full shadow-lg -top-2 -right-2 lg:-right-4 bg-secondary text-secondary-foreground"
                        >
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-secondary-foreground animate-pulse" />
                                <span className="text-sm font-medium">Live Tracking</span>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};