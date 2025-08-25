import {
  UserIcon,
  BoltIcon,
  RocketLaunchIcon,
} from "@heroicons/react/24/outline";

export interface NavigationItem {
  id: string;
  label: string;
  icon: React.ElementType;
  description: string;
}

export const navigationItems: NavigationItem[] = [
  {
    id: "presentacion",
    label: "Presentación",
    icon: UserIcon,
    description: "Conoce más sobre mí",
  },
  {
    id: "habilidades",
    label: "Habilidades",
    icon: BoltIcon,
    description: "Mis competencias técnicas",
  },
  {
    id: "proyectos",
    label: "Proyectos",
    icon: RocketLaunchIcon,
    description: "Trabajos destacados",
  },
];

export const getNavigationItem = (id: string): NavigationItem | undefined => {
  return navigationItems.find((item) => item.id === id);
};
