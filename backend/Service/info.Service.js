const platforms = [
  {
    id: "youtube",
    name: "YouTube",
    regex: /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.?be)\/.+$/,
  },
  {
    id: "instagram",
    name: "Instagram",
    regex: /^(https?:\/\/)?(www\.)?(instagram\.com|instagr\.am)\/.+$/,
  },
  {
    id: "twitter",
    name: "Twitter",
    regex: /^(https?:\/\/)?(www\.)?(twitter\.com|x\.com)\/.+$/,
  },
  {
    id: "facebook",
    name: "Facebook",
    regex: /^(https?:\/\/)?(www\.)?(facebook\.com|fb\.com)\/.+$/,
  },
  {
    id: "tiktok",
    name: "TikTok",
    regex: /^(https?:\/\/)?(www\.)?(tiktok\.com)\/.+$/,
  },
  {
    id: "pinterest",
    name: "Pinterest",
    regex: /^(https?:\/\/)?(www\.)?(pinterest\.com|pin\.it)\/.+$/,
  },
  {
    id: "reddit",
    name: "Reddit",
    regex: /^(https?:\/\/)?(www\.)?(reddit\.com|redd\.it)\/.+$/,
  },
];

function detectPlatform(url) {
  return platforms.find((platform) => platform.regex.test(url));
}

export const getInfo = async (url) => {
  const platform = detectPlatform(url);

  if (!platform) {
    throw new Error("Unsupported platform");
  }

  return {
    id: platform.id,
    name: platform.name,
    url,
  };
};