export type TowerSpec = {
  x: number;
  width: number;
  eaves: number;
  base: number;
  roof: number;
  windows?: number[];
  litWindow?: number;
};

export const windowPath = (x: number, y: number, width: number, height: number) => {
  const half = width / 2;
  return `M${x - half} ${y + height}V${y}Q${x - half} ${y - half} ${x} ${y - width}Q${x + half} ${y - half} ${x + half} ${y}V${y + height}Z`;
};
