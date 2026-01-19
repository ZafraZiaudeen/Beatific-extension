import React, { useEffect, useRef } from "react";
import musicIcon from "@/assets/images/musicIcon.svg";
import defaultCloseIcon from "@/assets/images/defaultClose.svg";
import thunderIcon from "@/assets/images/thunder.svg";
import cloudsIcon from "@/assets/images/clouds.png";
import birdsIcon from "@/assets/images/birds.png";
import treesIcon from "@/assets/images/trees.png";
import { useRelaxSounds } from "@/hooks/useRelaxSounds";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import SoundControl from "@/components/RelaxSounds/SoundControl";
import MasterVolumeControl from "@/components/RelaxSounds/MasterVolumeControl";
import {
  SOUND_TYPES,
  SOUND_COLORS,
  AUDIO_SOURCES,
} from "@/constants/relaxSoundsConstants";
import { useAppSelector } from "@/api/hooks";

interface RelaxSoundsProps {
  onToggle: () => void;
  relaxSoundsRef?: React.RefObject<HTMLDivElement | null>;
}

const RelaxSounds: React.FC<RelaxSoundsProps> = ({ onToggle, relaxSoundsRef }) => {
  // Get state from Redux
  const buttonFaded = useAppSelector((state) => state.ui.faded);
  const isOpen = useAppSelector((state) => state.ui.relaxSounds.visible);
  const plannerVisible = useAppSelector((state) => state.ui.planner.visible);

  const {
    volumes,
    adjustVolume,
    handleMuteAll,
    handleVolumeUpAll,
  } = useRelaxSounds();

  const popupRef = useRef<HTMLDivElement>(null);

  // Audio players for each sound
  const { audioRef: thunderAudioRef } = useAudioPlayer({
    volume: volumes.thunder,
    masterVolume: volumes.master,
  });

  const { audioRef: rainAudioRef } = useAudioPlayer({
    volume: volumes.rain,
    masterVolume: volumes.master,
  });

  const { audioRef: birdsAudioRef } = useAudioPlayer({
    volume: volumes.birds,
    masterVolume: volumes.master,
  });

  const { audioRef: forestAudioRef } = useAudioPlayer({
    volume: volumes.forest,
    masterVolume: volumes.master,
  });

  useEffect(() => {
    if (!isOpen && popupRef.current) {
      popupRef.current.classList.remove("animate-[scale-in-bl_0.2s_cubic-bezier(0.25,0.46,0.45,0.94)_both]");
      popupRef.current.classList.add("animate-[scale-out-bl_0.2s_cubic-bezier(0.55,0.085,0.68,0.53)_both]");
    }
  }, [isOpen]);

  return (
    <>
      <audio
        ref={thunderAudioRef}
        src={AUDIO_SOURCES.THUNDER}
        loop
        className="hidden"
      />
      <audio
        ref={rainAudioRef}
        src={AUDIO_SOURCES.RAIN}
        loop
        className="hidden"
      />
      <audio
        ref={birdsAudioRef}
        src={AUDIO_SOURCES.BIRDS}
        loop
        className="hidden"
      />
      <audio
        ref={forestAudioRef}
        src={AUDIO_SOURCES.TREES}
        loop
        className="hidden"
      />

      <div
        ref={relaxSoundsRef}
        className={`fixed bottom-[13px] left-[70px] z-[9999] transition-opacity duration-300 max-md:left-[13px] max-md:bottom-[90px] ${buttonFaded ? "opacity-[0.04]" : "opacity-100"} ${plannerVisible ? 'max-md:hidden' : ''}`}
        style={{ transition: "0.3s" }}
      >
        <button
          onClick={onToggle}
          className={`${isOpen
            ? "border-none outline-none flex justify-center items-center rounded-full transition-all duration-300 ease-in-out"
            : ""
            }`}
          id="doNotClose"
        >
          {!isOpen && (
            <img
              id="doNotClose"
              src={musicIcon}
              alt="music icon"
              className="cursor-pointer w-[19px] h-[19px]"
            />
          )}
          {isOpen && (
            <div
              className="w-6 h-6 rounded-full cursor-pointer bg-white flex justify-center items-center transition-all hover:bg-black group"
              id="doNotClose"
            >
              <img
                src={defaultCloseIcon}
                alt="close"
                className="max-w-6 max-h-6 group-hover:invert"
                id="doNotClose"
              />
            </div>
          )}
        </button>

        {isOpen && (
          <div
            ref={popupRef}
            className="w-[361px] h-[388px] bg-[#fffafa] rounded-[20px] fixed bottom-[44px] z-[9999] overflow-hidden shadow-[0px_0px_43px_-22px_rgba(0,0,0,0.75)] animate-[scale-in-bl_0.2s_cubic-bezier(0.25,0.46,0.45,0.94)_both] max-md:left-[60px] max-md:w-[calc(100vw-70px)]"
          >
            <div className="w-full h-[58px] bg-[#fff4f4] border-b border-[#fdeaea] flex justify-start items-center px-8 mb-[23px] gap-[22px]">
              <span className="text-black text-base tracking-normal font-[Varela Round]">
                Relax Sounds
              </span>
              <span className="text-black text-xs tracking-normal font-[Varela Round]">
                Adjust your environment
              </span>
            </div>

            <div className="mt-[31px] flex flex-col gap-[15px]">
              <SoundControl
                icon={thunderIcon}
                label="Thunder"
                value={volumes.thunder}
                color={SOUND_COLORS.THUNDER}
                onChange={(value) => adjustVolume(SOUND_TYPES.THUNDER, value)}
              />

              <SoundControl
                icon={cloudsIcon}
                label="Rain"
                value={volumes.rain}
                color={SOUND_COLORS.RAIN}
                onChange={(value) => adjustVolume(SOUND_TYPES.RAIN, value)}
              />

              <SoundControl
                icon={birdsIcon}
                label="Birds"
                value={volumes.birds}
                color={SOUND_COLORS.BIRDS}
                onChange={(value) => adjustVolume(SOUND_TYPES.BIRDS, value)}
              />

              <SoundControl
                icon={treesIcon}
                label="Forest"
                value={volumes.forest}
                color={SOUND_COLORS.TREES}
                onChange={(value) => adjustVolume(SOUND_TYPES.TREES, value)}
              />
            </div>

            <MasterVolumeControl
              value={volumes.master}
              onChange={(value) => adjustVolume(SOUND_TYPES.ALL, value)}
              onMute={handleMuteAll}
              onVolumeUp={handleVolumeUpAll}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default RelaxSounds;