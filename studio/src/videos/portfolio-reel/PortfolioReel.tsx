import React from "react";
import { AbsoluteFill } from "remotion";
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
import { MailbariScene } from "../../scenes/MailbariScene";
import { MobileScene } from "../../scenes/MobileScene";
import { MosaicScene } from "../../scenes/MosaicScene";
import { SitebariScene } from "../../scenes/SitebariScene";
import { SyncbariScene } from "../../scenes/SyncbariScene";
import { scenes, start, T } from "./timeline";

import { Audio } from "@remotion/media";
import { interpolate, staticFile } from "remotion";
import { total } from "./timeline";
// Music: "App Explainer Background (Tech Minimal)" — Pixabay Content License (free, no attribution).

const push = () => (
  <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T, easing: ease.inOut })} />
);

export const PortfolioReel: React.FC = () => (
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
      <TransitionSeries.Sequence name="MailBari" durationInFrames={scenes.mailbari}>
        <MailbariScene />
      </TransitionSeries.Sequence>
      {push()}
      <TransitionSeries.Sequence name="Mobile" durationInFrames={scenes.mobile}>
        <MobileScene />
      </TransitionSeries.Sequence>
      {push()}
      <TransitionSeries.Sequence name="Mosaic" durationInFrames={scenes.mosaic}>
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
        { from: start.adsfixter + 20, to: start.adsfixter + 150, text: "*AdsFixter* — redesigned as a software company." },
        { from: start.adsfixter + 160, to: start.adsfixter + 290, text: "Clear hierarchy, built for *growth*." },
        { from: start.sitebari + 20, to: start.sitebari + 230, text: "*Sitebari* — launch a store in minutes." },
        { from: start.sitebari + 240, to: start.sitebari + 338, text: "Trusted by *6000+* users." },
        { from: start.syncbari + 20, to: start.syncbari + 140, text: "*Syncbari* — an agency CRM in one place." },
        { from: start.syncbari + 150, to: start.syncbari + 264, text: "Complex flows, made *simple*." },
        { from: start.mailbari + 20, to: start.mailbari + 204, text: "*MailBari* — business email for modern teams." },
        { from: start.mobile + 20, to: start.mobile + 176, text: "Mobile apps that help students *focus*." },
        { from: start.mosaic + 24, to: start.mosaic + 140, text: "And many more — all *designed* by me." },
        { from: start.mosaic + 178, to: start.mosaic + 300, text: "From desktop to *mobile*." },
      ]}
    />
  </AbsoluteFill>
);
