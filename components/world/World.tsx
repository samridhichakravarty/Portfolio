import { Actor, Sprite } from "./Actor";
import { Defs } from "./art";
import { NextStop, QuestionTree, ReadingRoom, RoadScene, Toolbox, WebsitesLand } from "./Land";
import { ART } from "./manifest";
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
        <Toolbox />
        <ReadingRoom />
        <QuestionTree />
        <NextStop />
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
