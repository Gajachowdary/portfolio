"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function HeroMedia() {
  const [videoAvailable, setVideoAvailable] = useState(false);

  useEffect(() => {
    fetch("/hero/intro.mp4", { method: "HEAD" })
      .then(response => setVideoAvailable(response.ok))
      .catch(() => setVideoAvailable(false));
  }, []);

  return (
    <div className="portrait-frame">
      {videoAvailable ? (
        <video className="portrait" src="/hero/intro.mp4" autoPlay muted loop playsInline aria-label="Introduction video" />
      ) : (
        <Image src="/images/profile.jpg" alt="Paturu Gajapathi" fill priority sizes="(max-width: 760px) 82vw, 42vw" className="portrait" />
      )}
      <span className="portrait-label label-top">AI / ML</span>
      <span className="portrait-label label-bottom">WEB DEV</span>
    </div>
  );
}
