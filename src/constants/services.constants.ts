import { Smartphone, Globe } from "lucide-react";
import type { Service } from "@/types/services.types";

export const SERVICES: Service[] = [
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Crafting seamless and user-friendly mobile applications for iOS and Android platforms.",
    color: "bg-primary",
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Designing responsive and engaging websites tailored to user needs and modern standards.",
    color: "bg-secondary",
  },
];

