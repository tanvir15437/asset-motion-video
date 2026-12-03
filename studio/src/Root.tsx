import { Composition, Folder } from "remotion";
import { PortfolioReel } from "./videos/portfolio-reel/PortfolioReel";
import { PortfolioReels } from "./videos/portfolio-reels/PortfolioReels";

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Portfolio">
      <Composition
        id="PortfolioReel"
        component={PortfolioReel}
        durationInFrames={2364}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="PortfolioReels"
        component={PortfolioReels}
        durationInFrames={1872}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
