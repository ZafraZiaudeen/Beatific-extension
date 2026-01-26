import { useState, useEffect, useCallback } from "react";
import moment from "moment";
import { getBackgroundImage, initializeBackgroundImages } from "@/utils/backgroundUtils";

interface UseBackgroundImageOptions {
  token?: string;
  autoRefresh?: boolean;
}

export const useBackgroundImage = (options: UseBackgroundImageOptions = {}) => {
  const { token, autoRefresh = true } = options;
  const [bgImage, setBgImage] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadImage = useCallback(async () => {
    setIsLoading(true);
    try {
      const image = await initializeBackgroundImages(token);
      setBgImage(image);
    } catch (error) {
      console.error("Error loading background image:", error);
      const fallbackImage = await getBackgroundImage(token);
      setBgImage(fallbackImage);
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  const refreshImage = useCallback(async () => {
    const image = await getBackgroundImage(token);
    setBgImage(image);
  }, [token]);

  useEffect(() => {
    loadImage();
  }, [loadImage]);

  useEffect(() => {
    if (!autoRefresh) return;

    const checkDateChange = async () => {
      const today = moment().format("YYYY-MM-DD");
      const lastDate = localStorage.getItem("lastBackgroundDate");

      if (lastDate !== today) {
        localStorage.setItem("lastBackgroundDate", today);
        await refreshImage();
      }
    };

    const interval = setInterval(checkDateChange, 60000);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshImage]);

  return {
    bgImage,
    isLoading,
    refreshImage,
  };
};
