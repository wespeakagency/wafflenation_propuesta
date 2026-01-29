import { LucideIcon } from "lucide-react";

export interface SlideProps {
  isActive: boolean;
  onNext: () => void;
  onPrev: () => void;
}

export interface ValueProp {
  title: string;
  desc: string;
  icon: LucideIcon;
}

export interface CampaignItem {
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  image: string;
}