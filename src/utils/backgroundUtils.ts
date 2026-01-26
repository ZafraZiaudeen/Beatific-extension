import axios from "axios";
import moment from "moment";
import Dexie, { type Table } from "dexie";
import bgImage3 from "../assets/bgImages/3.jpg";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

interface ImageRecord {
  key: string;
  value: string;
}

class BeatificDatabase extends Dexie {
  backgroundImages!: Table<ImageRecord, string>;

  constructor() {
    super("beatific");
    this.version(1).stores({ backgroundImages: "key,value" });
  }
}

export const db = new BeatificDatabase();

const getFromLocalStorage = (key: string): unknown => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch {
    return null;
  }
};

const saveToLocalStorage = (data: Record<string, unknown>): void => {
  try {
    Object.entries(data).forEach(([key, value]) => {
      localStorage.setItem(key, JSON.stringify(value));
    });
  } catch (error) {
    console.error("Error saving to localStorage:", error);
  }
};

export const getBingImage = (): Promise<string> => {
  return new Promise((resolve) => {
    const storageRes = getFromLocalStorage("bingImage") as {
      bingImage?: { date: string; imageData: string };
    } | null;
    const today = moment().format("YYYY-MM-DD");
    const bingImage = storageRes?.bingImage;

    if (bingImage?.date === today) {
      return resolve(bingImage?.imageData);
    }

    fetch("https://bing.biturl.top/")
      .then((res) => res.json())
      .then((data) => {
        const selectedImage = data.url;
        saveToLocalStorage({
          bingImage: { date: today, imageData: selectedImage },
        });
        resolve(selectedImage);
      })
      .catch((error) => {
        console.error("Error fetching Bing image:", error);
        // Fallback to local image
        resolve(bgImage3);
      });
  });
};

export const getImageForToday = (): string => {
  const images = [bgImage3];
  const today = new Date();
  const dayOfMonth = today.getDate();
  const imageIndex = (dayOfMonth - 1) % images.length;
  return images[imageIndex];
};

export const isInstalledToday = (): boolean => {
  const getFromBrowserStorage = () => {
    const today = moment().format("YYYY-MM-DD");
    const localDate = localStorage.getItem("installDate");

    if (localDate) {
      return today === localDate;
    }

    localStorage.setItem("installDate", today);
    return true;
  };

  const isSafari = !!(window as Window & { GestureEvent?: unknown }).GestureEvent;
  if (isSafari) return getFromBrowserStorage();

  // Check Chrome storage
  if (typeof chrome !== "undefined" && chrome?.storage) {
    chrome?.storage?.sync?.get("installDate", async (result) => {
      if (result.installDate) {
        const today = moment().format("YYYY-MM-DD");
        return today === result.installDate;
      }
    });
    return false;
  }

  return getFromBrowserStorage();
};

export const fetchImageFromServer = (date: string, token?: string): Promise<string | null> => {
  return new Promise((resolve) => {
    const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

    axios
      .get(`${API_BASE_URL}/images/${date}`, config)
      .then((res) => {
        if (res.data.image) {
          return resolve(res.data.image);
        }
        return resolve(null);
      })
      .catch((err) => {
        console.error("Error fetching image from server:", err);
        return resolve(null);
      });
  });
};

export const getImageFromDb = async (date: string): Promise<string | null> => {
  return new Promise((resolve) => {
    db.transaction("rw", db.backgroundImages, async () => {
      try {
        const result = await db.backgroundImages.get(`beatific-image-${date}`);
        if (!result) return resolve(null);
        resolve(result.value);
      } catch (e: unknown) {
        console.error("Error getting image from db:", e);
        return resolve(null);
      }
    }).catch(() => resolve(null));
  });
};

export const storeImage = (date: string, image: string): void => {
  db.backgroundImages
    .add({ key: `beatific-image-${date}`, value: image })
    .then(() => {
      console.log("Added image to the database.");
    })
    .catch((e: unknown) => {
      console.error("Error storing image:", e);
    });
};

export const updateImage = (date: string, image: string): void => {
  const imageRecord = { key: `beatific-image-${date}`, value: image };

  db.backgroundImages
    .put(imageRecord)
    .then(() => {
      console.log(`Image for date ${date} has been updated successfully.`);
    })
    .catch((e: unknown) => {
      console.error(`Failed to update image for date ${date}. Error: `, e);
    });
};

export const getBeatificImage = async (
  imageDate: string,
  token?: string
): Promise<string | null> => {
  const dbImageResult = await getImageFromDb(imageDate);
  if (dbImageResult) return dbImageResult;

  const imageFromBeatific = await fetchImageFromServer(imageDate, token);
  if (imageFromBeatific) return imageFromBeatific;

  return null;
};

export const getBackgroundImage = async (token?: string): Promise<string> => {
  const installedToday = isInstalledToday();
  const today = moment().format("YYYY-MM-DD");

  if (installedToday) {
    const imagesResult = getImageForToday();
    return imagesResult;
  }

  const beatificImage = await getBeatificImage(today, token);

  if (beatificImage) return beatificImage;

  const bingImage = await getBingImage();
  return bingImage;
};

export const initializeBackgroundImages = async (token?: string): Promise<string> => {
  const installedToday = isInstalledToday();

  if (installedToday) {
    return getImageForToday();
  }

  const today = moment();
  const tomorrow = moment().add(1, "day");
  const todayParsed = today.format("YYYY-MM-DD");
  const tomorrowParsed = tomorrow.format("YYYY-MM-DD");

  const todayImageInDb = await getImageFromDb(todayParsed);
  if (todayImageInDb) {
    fetchAndStoreTomorrowImage(tomorrowParsed, token);
    return todayImageInDb;
  }

  const todayImage = await fetchImageFromServer(todayParsed, token);

  if (todayImage) {
    storeImage(todayParsed, todayImage);
    fetchAndStoreTomorrowImage(tomorrowParsed, token);
    return todayImage;
  }

  const bingImage = await getBingImage();
  return bingImage;
};

const fetchAndStoreTomorrowImage = async (tomorrowDate: string, token?: string): Promise<void> => {
  const tomorrowImageInDb = await getImageFromDb(tomorrowDate);

  if (!tomorrowImageInDb) {
    const tomorrowImage = await fetchImageFromServer(tomorrowDate, token);
    if (tomorrowImage) {
      storeImage(tomorrowDate, tomorrowImage);
    }
  }

  db.close();
};
