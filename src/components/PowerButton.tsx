import { Power } from "lucide-react";
import { cn } from "@/lib/utils";

interface PowerButtonProps {
  isActive: boolean;
  position: "center" | "top-left";
  onClick: () => void;
  className?: string;
}

const PowerButton = ({ isActive, position, onClick, className }: PowerButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "fixed z-50 w-20 h-20 rounded-full transition-all duration-1000 ease-in-out",
        "flex items-center justify-center",
        "bg-gradient-to-br from-red-500 to-red-600",
        "hover:scale-110 active:scale-95",
        isActive && "animate-power-glow",
  position === "center" && "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
  position === "top-left" && "top-8 left-8",
        className
      )}
      style={{
        boxShadow: isActive 
          ? "0 0 30px rgba(239, 68, 68, 0.6), 0 0 60px rgba(239, 68, 68, 0.3)"
          : "0 0 20px rgba(239, 68, 68, 0.4)"
      }}
    >
      <Power 
        className={cn(
          "w-10 h-10 text-white transition-transform duration-300",
          isActive && "rotate-180"
        )} 
      />
    </button>
  );
};

export default PowerButton;
