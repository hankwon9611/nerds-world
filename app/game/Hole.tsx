"use client";

import { Character } from "./GameBoard";

type Props = {
  id: number;
  character: Character;
  x: number;
  y: number;
  onHit: (id: number, character: Character) => void;
};

export default function Hole({ id, character, x, y, onHit }: Props) {
  return (
    <div
      className="hole"
      style={{
        left: `${x}%`,
        top: `${y}%`,
      }}
      onClick={() => onHit(id, character)}
    >
      <img
        src={`/characters/${character}.png`}
        className={`character ${character}`}
        draggable={false}
        alt={character}
      />
    </div>
  );
}
