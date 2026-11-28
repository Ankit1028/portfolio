import { Smartphone, Globe } from "lucide-react";
import type { Service } from "@/types/services.types";

export const SERVICES: Service[] = [
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Production React Native apps for iOS & Android: geolocation, background tasks, offline-first storage, native Java modules, payments and push notifications.",
  },
  {
    icon: Globe,
    title: "Full-Stack Web Development",
    description:
      "Data-heavy web portals and dashboards, from database design and REST APIs to role-based access and responsive, pixel-perfect frontends.",
  },
];
