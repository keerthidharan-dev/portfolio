import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MobileFrameProps {
  children: ReactNode;
  isPoweredOn: boolean;
  className?: string;
}

const MobileFrame = ({ children, isPoweredOn, className }: MobileFrameProps) => {
  return (
    <div
      className={cn(
        "relative w-[380px] h-[720px] bg-gray-900 rounded-[3rem] p-4",
        "border-8 border-gray-800 shadow-2xl",
        "transition-all duration-700",
        isPoweredOn ? "animate-slide-in-mobile" : "opacity-0 scale-50",
        className
      )}
      style={{
        boxShadow: isPoweredOn 
          ? "0 20px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(20, 184, 166, 0.2)"
          : "none"
      }}
    >
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl z-10" />
      
      {/* Screen */}
      <div className={cn(
        "relative h-full bg-gradient-to-br from-gray-900 to-gray-950 rounded-[2.5rem]",
        "overflow-hidden transition-opacity duration-500",
        isPoweredOn ? "opacity-100" : "opacity-0"
      )}>
        {children}
      </div>
      
      {/* Power indicator dot */}
      <div className={cn(
        "absolute top-8 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full",
        "transition-colors duration-300",
        isPoweredOn ? "bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]" : "bg-gray-700"
      )} />
    </div>
  );
};

export default MobileFrame;
