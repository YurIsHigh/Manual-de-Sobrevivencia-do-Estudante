import React from "react";
import {
  FileCheck2,
  Headset,
  HeartHandshake,
  Compass,
  PackageSearch,
  Cross,
  BookOpen,
  Wallet,
  BookOpenCheck,
} from "lucide-react";
import { Sector } from "@/data/campusData";

interface SectorIconProps {
  iconName: Sector["iconName"];
  className?: string;
}

export default function SectorIcon({
  iconName,
  className = "h-5 w-5",
}: SectorIconProps) {
  switch (iconName) {
    case "FileCheck2":
      return <FileCheck2 className={className} />;
    case "Headset":
      return <Headset className={className} />;
    case "HeartHandshake":
      return <HeartHandshake className={className} />;
    case "Compass":
      return <Compass className={className} />;
    case "PackageSearch":
      return <PackageSearch className={className} />;
    case "Cross":
      return <Cross className={className} />;
    case "BookOpen":
      return <BookOpen className={className} />;
    case "Wallet":
      return <Wallet className={className} />;
    case "BookOpenCheck":
      return <BookOpenCheck className={className} />;
  }
}
