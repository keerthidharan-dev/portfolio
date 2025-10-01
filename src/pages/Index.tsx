import { useState } from "react";
import PowerButton from "@/components/PowerButton";
import MatrixRain from "@/components/MatrixRain";
import MobileFrame from "@/components/MobileFrame";
import PortfolioContent from "@/components/PortfolioContent";
import DetailPanel from "@/components/DetailPanel";

const Index = () => {
  const [isPoweredOn, setIsPoweredOn] = useState(false);
  const [powerButtonPosition, setPowerButtonPosition] = useState<'center' | 'top-left'>('center');
  const [showMobileFrame, setShowMobileFrame] = useState(false);
  const [detailPanel, setDetailPanel] = useState<{
    type: "skill" | "achievement" | "certification" | "activity" | "project" | "profile" | null;
    data: any;
  }>({ type: null, data: null });

  const handlePowerClick = () => {
    if (!isPoweredOn) {
      setIsPoweredOn(true);
      setTimeout(() => {
        setPowerButtonPosition('top-left');
        setTimeout(() => {
          setShowMobileFrame(true);
        }, 1000); // match PowerButton transition duration
      }, 10);
    } else {
      setIsPoweredOn(false);
      setDetailPanel({ type: null, data: null });
      setPowerButtonPosition('center');
      setShowMobileFrame(false);
    }
  };

  const handleCardClick = (
    type: "skill" | "achievement" | "certification" | "activity" | "project" | "profile",
    data: any
  ) => {
    setDetailPanel({ type, data });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-950 overflow-hidden relative">
      {/* Power Button */}
      <PowerButton
        isActive={isPoweredOn}
        position={powerButtonPosition}
        onClick={handlePowerClick}
      />
      {/* Mobile Frame with Portfolio */}
      {showMobileFrame && (
        <div className="flex items-center justify-center min-h-screen py-12">
          <MobileFrame isPoweredOn={isPoweredOn}>
            <PortfolioContent onCardClick={
              handleCardClick as (
                type: "skill" | "achievement" | "certification" | "activity" | "project" | "profile",
                data: any
              ) => void
            } />
          </MobileFrame>
        </div>
      )}
      {/* Detail Panel */}
      {detailPanel.type && detailPanel.data && (
        <DetailPanel
          type={detailPanel.type}
          data={detailPanel.data}
          onClose={() => setDetailPanel({ type: null, data: null })}
        />
      )}
      {/* Ambient background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>
    </div>
  );
};

export default Index;
