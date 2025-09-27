
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Search, Users, Handshake } from "lucide-react";

const steps = [
    {
        icon: Search,
        title: "Discover Needs & Skills",
        description: "Easily share what you need help with or how you can assist others in your local area."
    },
    {
        icon: Users,
        title: "Connect Locally",
        description: "Find neighbors in your postal code area for quick, convenient, and meaningful connections."
    },
    {
        icon: Handshake,
        title: "Build Trust Together",
        description: "Verified users and community reviews help foster a safe, reliable, and supportive neighborhood."
    }
]

export function HowItWorks() {
    return (
        <section id="how-it-works" className="text-center">
            <h2 className="text-3xl font-bold font-headline mb-12">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
                {/* Dashed line for desktop */}
                <div className="hidden md:block absolute top-1/2 left-0 w-full -translate-y-1/2 mt-[-2rem]">
                    <div className="flex justify-center items-center">
                        <div className="w-1/3 border-t-2 border-dashed border-border mx-4"></div>
                        <div className="w-1/3 border-t-2 border-dashed border-border mx-4"></div>
                    </div>
                </div>

                {steps.map((step, index) => (
                    <div key={index} className="flex flex-col items-center text-center z-10">
                        <div className="relative mb-4">
                            <div className={`h-16 w-16 flex items-center justify-center bg-card border-2 border-primary/50 rounded-full text-primary`}>
                                <step.icon className="h-8 w-8" />
                            </div>
                             <div className="absolute -top-4 -right-4 h-8 w-8 flex items-center justify-center bg-primary text-primary-foreground rounded-full font-bold text-sm">
                                {index + 1}
                            </div>
                        </div>
                        <CardTitle className="mb-2 text-xl font-headline">{step.title}</CardTitle>
                        <CardDescription>{step.description}</CardDescription>
                    </div>
                ))}
            </div>
        </section>
    )
}
