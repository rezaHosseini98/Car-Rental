import React, { useState } from "react";
import videoImg from "../assets/video-img.webp";
import { Play, X } from "lucide-react";

const VideoSection = () => {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section className="px-4 sm:py-20 py-16 flex justify-center items-center bg-white head-reveal">
      <div className="relative w-full max-w-7xl">
        <div
          className="relative cursor-pointer group"
          onClick={() => setShowVideo(true)}
        >
          <img
            src={videoImg}
            alt="BMW car"
            className="w-full sm:h-[450px] h-[350px] rounded-2xl object-cover shadow-2xl transition-all duration-500 group-hover:brightness-75"
          />

          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <span className="relative flex justify-center items-center w-20 h-20 rounded-full bg-white bg-opacity-90 shadow-2xl">
              <span className="absolute w-24 h-24 bg-white opacity-40 rounded-full animate-ping"></span>
              <Play className="text-red-600 fill-red-600 w-8 h-8 ml-1" />
            </span>
          </div>
        </div>

        {showVideo && (
          <div className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center px-4 backdrop-blur-sm transition-all">
            <div className="relative w-full max-w-4xl">
              <button
                onClick={() => setShowVideo(false)}
                className="absolute -top-12 right-0 text-white flex items-center gap-1 hover:text-red-500 transition-colors"
              >
                <span className="text-sm font-bold">بستن</span>
                <X size={28} />
              </button>

              <div className="relative w-full h-0 pb-[56.25%] bg-black rounded-xl overflow-hidden shadow-2xl">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/YAFUyPp_238?autoplay=1&mute=0&rel=0"
                  title="BMW M3 Competition"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default VideoSection;
