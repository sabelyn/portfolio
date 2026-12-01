import type { FC } from "react";

import { windowPath } from "../castle.ts";
import type { TowerSpec } from "../castle.ts";

type TowerProps = {
  tower: TowerSpec;
};

const Tower: FC<TowerProps> = ({ tower }) => {
  const { x, width, eaves, base, roof, windows = [], litWindow } = tower;
  const opening = Math.max(4, width * 0.17);

  return (
    <>
      <rect x={x - width / 2} y={eaves} width={width} height={base - eaves} />
      <path d={roofPath(tower)} />
      <path d={`M${x} ${eaves - roof}v${-roof * 0.09}`} />
      {windows.map((y, i) =>
        i === litWindow ? (
          <path key={y} d={windowPath(x, y, 13, 22)} fill="var(--accent)" stroke="none" />
        ) : (
          <path key={y} d={windowPath(x, y, opening, opening * 2)} />
        )
      )}
    </>
  );
};

const roofPath = ({ x, width, eaves, roof }: TowerSpec) => {
  const half = width / 2 + 4;
  const apex = eaves - roof;
  const bend = eaves - roof * 0.3;
  return [
    `M${x - half} ${eaves}`,
    `Q${x - half * 0.45} ${bend} ${x} ${apex}`,
    `Q${x + half * 0.45} ${bend} ${x + half} ${eaves}Z`
  ].join("");
};

export default Tower;
