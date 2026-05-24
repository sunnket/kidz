"use client";

import { useEffect, useState } from "react";
import { getGPUTier } from "detect-gpu";

export const useGPUDetect = () => {
  const [isLowEnd, setIsLowEnd] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkGPU = async () => {
      try {
        // Mobile check
        const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent
        ) || (window.innerWidth < 768);

        if (isMobileDevice) {
          setIsLowEnd(true);
          setLoading(false);
          return;
        }

        const gpuTier = await getGPUTier();
        // gpuTier.tier: 0 (unknown/very slow), 1 (slow), 2 (medium), 3 (fast)
        if (gpuTier.tier <= 1) {
          setIsLowEnd(true);
        } else {
          setIsLowEnd(false);
        }
      } catch (err) {
        console.warn("GPU check failed, defaulting to high-end mode:", err);
        setIsLowEnd(false);
      } finally {
        setLoading(false);
      }
    };

    checkGPU();
  }, []);

  return { isLowEnd, loading };
};
