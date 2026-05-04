import { CheckIcon } from "lucide-react";

export const pricingData = [
    {
        title: "Starter",
        price: 19,
        features: [
            { name: "Single website license", icon: CheckIcon },
            { name: "Full source code", icon: CheckIcon },
            { name: "Responsive layout", icon: CheckIcon },
            { name: "Basic customization guide", icon: CheckIcon },
            { name: "Future minor updates", icon: CheckIcon },
        ],
        buttonText: "Buy Starter",
    },
    {
        title: "Pro",
        price: 49,
        mostPopular: true,
        features: [
            { name: "Everything in Starter", icon: CheckIcon },
            { name: "Multi-project usage", icon: CheckIcon },
            { name: "Advanced UI sections", icon: CheckIcon },
            { name: "Priority email support", icon: CheckIcon },
            { name: "Conversion-focused blocks", icon: CheckIcon },
            { name: "Extended update access", icon: CheckIcon },
        ],
        buttonText: "Buy Pro",
    },
    {
        title: "Agency",
        price: 99,
        features: [
            { name: "Everything in Pro", icon: CheckIcon },
            { name: "Client project usage", icon: CheckIcon },
            { name: "White-label friendly structure", icon: CheckIcon },
            { name: "Team handoff-ready codebase", icon: CheckIcon },
            { name: "Premium onboarding support", icon: CheckIcon },
        ],
        buttonText: "Buy Agency",
    }
];
