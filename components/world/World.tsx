import { Actor, Sprite } from "./Actor";
import { Defs } from "./art";
import { QuestionTree, ReadingRoom, RoadScene, Toolbox, WebsitesLand } from "./Land";
import { ClimbLand, FreelanceCamp, PostOffice, WorkStreet } from "./LifeLands";
import { ART } from "./manifest";
import { BookLand, FactoryLand, GardenLand, SummitLand } from "./ServiceLands";
import { TakeOff } from "./TakeOff";
import { WorldMotion } from "./WorldMotion";

export function World() {
  return (
    <div className="world" data-world>
      <Defs />
      <TakeOff />
      <div className="land" data-land>
        <svg className="road" data-road aria-hidden focusable="false">
          <path className="road-shadow" />
          <path className="road-edge" />
          <path className="road-top" />
          <path className="road-line" />
        </svg>
        <RoadScene />
        <WebsitesLand />
        <FactoryLand />
        <BookLand />
        <ReadingRoom />
        <GardenLand />
        <SummitLand />
        <WorkStreet />
        <ClimbLand />
        <FreelanceCamp />
        <Toolbox />
        <QuestionTree />
        <PostOffice />
        <div className="traveller" data-traveller aria-hidden>
          <span className="flip" data-flip>
            <Actor pose="walk" />
            {ART.wave && <Sprite sheet={ART.wave} pose="wave" />}
          </span>
        </div>
      </div>
      <WorldMotion />
    </div>
  );
}
