import { Composition, Folder, Still } from "remotion";
import { PortfolioReel } from "./videos/portfolio-reel/PortfolioReel";
import { PortfolioReels } from "./videos/portfolio-reels/PortfolioReels";
import { CharacterDemo, demoDuration } from "./videos/character-demo/CharacterDemo";
import { SweetySheet } from "./videos/character-demo/SweetySheet";
import { FamilySheet } from "./videos/character-demo/FamilySheet";
import { EmranSheet } from "./videos/character-demo/EmranSheet";

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
      <Folder name="Characters">
        <Composition
          id="CharacterDemo"
          component={CharacterDemo}
          durationInFrames={demoDuration}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="CharacterDemoVertical"
          component={CharacterDemo}
          durationInFrames={demoDuration}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="SweetyDemo"
          component={CharacterDemo}
          defaultProps={{ who: "sweety" as const }}
          durationInFrames={demoDuration}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="SweetyDemoVertical"
          component={CharacterDemo}
          defaultProps={{ who: "sweety" as const }}
          durationInFrames={demoDuration}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still id="SweetySheet" component={SweetySheet} width={1920} height={1080} />
        <Composition
          id="TasfiDemo"
          component={CharacterDemo}
          defaultProps={{ who: "tasfi" as const }}
          durationInFrames={demoDuration}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="TasfiDemoVertical"
          component={CharacterDemo}
          defaultProps={{ who: "tasfi" as const }}
          durationInFrames={demoDuration}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still id="FamilySheet" component={FamilySheet} width={1920} height={1080} />
        <Composition
          id="EmranDemo"
          component={CharacterDemo}
          defaultProps={{ who: "emran" as const }}
          durationInFrames={demoDuration}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="EmranDemoVertical"
          component={CharacterDemo}
          defaultProps={{ who: "emran" as const }}
          durationInFrames={demoDuration}
          fps={30}
          width={1080}
          height={1920}
        />
        <Still id="EmranSheet" component={EmranSheet} width={1920} height={1080} />
      </Folder>
    </>
  );
};
