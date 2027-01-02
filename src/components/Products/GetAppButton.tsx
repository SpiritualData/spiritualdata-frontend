import { useEffect, useState } from "react";
import { Button, useTheme } from "@mui/material";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import { preparePlayStore } from "../../utils/funnelTracking";

// The Quest phone app, offered to people visiting on a phone. The iPhone button appears once Apple's
// public lookup lists the app, so it needs no change on release day.
const PLAY_URL = "https://play.google.com/store/apps/details?id=com.spiritualdata.quest";
const APPLE_ID = "6833307447";

type StoreLink = { label: string; url: string };

async function storeLink(userAgent: string): Promise<StoreLink | null> {
  if (/Android/i.test(userAgent)) return { label: "Get the app on Google Play", url: preparePlayStore(PLAY_URL) };
  if (!/iPhone|iPad|iPod/.test(userAgent)) return null;
  try {
    const found = await (await fetch(`https://itunes.apple.com/lookup?id=${APPLE_ID}`)).json();
    return found.resultCount > 0
      ? { label: "Get the app on the App Store", url: `https://apps.apple.com/app/id${APPLE_ID}` }
      : null;
  } catch {
    return null;
  }
}

const GetAppButton = () => {
  const theme = useTheme();
  const [link, setLink] = useState<StoreLink | null>(null);

  useEffect(() => {
    let live = true;
    storeLink(navigator.userAgent).then((found) => {
      if (live) setLink(found);
    });
    return () => {
      live = false;
    };
  }, []);

  if (!link) return null;
  return (
    <Button
      id="get-app-button"
      variant="contained"
      href={link.url}
      target="_blank"
      rel="noopener"
      startIcon={<PhoneIphoneIcon />}
      sx={{
        backgroundColor: theme.palette.primary.hero,
        color: theme.palette.cosmic.primary,
        "&:hover": { backgroundColor: theme.palette.primary.hero, color: theme.palette.primary.focus },
        borderRadius: 8,
        minHeight: 48,
        px: 4,
        fontWeight: 700,
        alignSelf: { xs: "center", md: "flex-start" },
      }}
    >
      {link.label}
    </Button>
  );
};

export default GetAppButton;
