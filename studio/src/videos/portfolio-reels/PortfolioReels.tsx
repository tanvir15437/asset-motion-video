import React from "react";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import "../../brand/fonts";
import { Subtitles } from "../../brand/Subtitle";
import { ease } from "../../lib/anim";
import { AdsfixterScene } from "../../scenes/AdsfixterScene";
import { ContactScene } from "../../scenes/ContactScene";
import { DesignScene } from "../../scenes/DesignScene";
import { HookScene } from "../../scenes/HookScene";
import { IntroScene } from "../../scenes/IntroScene";
import { MosaicScene } from "../../scenes/MosaicScene";
import { SitebariScene } from "../../scenes/SitebariScene";
import { SyncbariScene } from "../../scenes/SyncbariScene";
import { scenes, start, T, total } from "./timeline";

// Same scenes as the 16:9 reel — they re-layout themselves for 9:16 via useLayout().
const push = () => (
  <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T, easing: ease.inOut })} />
);

export const PortfolioReels: React.FC = () => (
  <AbsoluteFill style={{ background: "#080C18" }}>
    <Audio
      name="Music"
      src={staticFile("music.mp3")}
      volume={(f) => interpolate(f, [0, 6, total - 50, total - 2], [0, 0.85, 0.85, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
    />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={scenes.hook}>
        <HookScene />
      </TransitionSeries.Sequence>
      {push()}
      <TransitionSeries.Sequence name="Intro" durationInFrames={scenes.intro}>
        <IntroScene />
      </TransitionSeries.Sequence>
      {push()}
      <TransitionSeries.Sequence name="I design" durationInFrames={scenes.design}>
        <DesignScene />
      </TransitionSeries.Sequence>
      {push()}
      <TransitionSeries.Sequence name="AdsFixter" durationInFrames={scenes.adsfixter}>
        <AdsfixterScene />
      </TransitionSeries.Sequence>
      {push()}
      <TransitionSeries.Sequence name="Sitebari" durationInFrames={scenes.sitebari}>
        <SitebariScene />
      </TransitionSeries.Sequence>
      {push()}
      <TransitionSeries.Sequence name="Syncbari" durationInFrames={scenes.syncbari}>
        <SyncbariScene />
      </TransitionSeries.Sequence>
      {push()}
      <TransitionSeries.Sequence name="Design wall" durationInFrames={scenes.phones}>
        <MosaicScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T, easing: ease.inOut })} />
      <TransitionSeries.Sequence name="Contact (incoming call)" durationInFrames={scenes.contact}>
        <ContactScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Subtitles
      lines={[
        { from: start.hook + 14, to: start.hook + 128, text: "Every great product starts as a *sketch*." },
        { from: start.adsfixter + 20, to: start.adsfixter + 120, text: "*AdsFixter* — redesigned as a software company." },
        { from: start.adsfixter + 140, to: start.adsfixter + 245, text: "Clear hierarchy, built for *growth*." },
        { from: start.sitebari + 20, to: start.sitebari + 230, text: "*Sitebari* — launch a store in minutes." },
        { from: start.sitebari + 240, to: start.sitebari + 322, text: "Trusted by *6000+* users." },
        { from: start.syncbari + 20, to: start.syncbari + 140, text: "*Syncbari* — an agency CRM in one place." },
        { from: start.syncbari + 150, to: start.syncbari + 260, text: "Complex flows, made *simple*." },
        { from: start.phones + 24, to: start.phones + 140, text: "And many more — all *designed* by me." },
        { from: start.phones + 178, to: start.phones + 300, text: "From desktop to *mobile*." },
      ]}
    />
  </AbsoluteFill>
);
