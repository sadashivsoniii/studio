
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Search, PlusSquare, Handshake } from "lucide-react";

const steps = [
    {
        icon: Search,
        title: "Find or Post",
        description: "Search for services you need or post a request/offer to the community board."
    },
    {
        icon: PlusSquare,
        title: "Connect & Chat",
        description: "Securely message neighbors to discuss details, timing, and compensation."
    },
    {
        icon: Handshake,
        title: "Get it Done",
        description: "Complete the task and build stronger connections with your neighbors."
    }
]

export function HowItWorks() {
    return (
        <section id="how-it-works" className="text-center">
            <h2 className="text-3xl font-bold font-headline mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                Getting help or offering your skills is simple and secure.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {steps.map((step, index) => (
                    <Card key={index} className="text-center bg-card/50">
                        <CardHeader>
                            <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit mb-4">
                                <step.icon className="h-8 w-8" />
                            </div>
                            <CardTitle>{step.title}</CardTitle>
                            <CardDescription>{step.description}</CardDescription>
                        </CardHeader>
                    </Card>
                ))}
            </div>
        </section>
    )
}
