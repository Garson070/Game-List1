import { SyntheticEvent } from 'react';

import { Game } from '../model/types';
import styles from './GameCard.module.scss';

interface Props {
  game: Game;
}

const FALLBACK_IMAGE =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
       <rect width="100%" height="100%" fill="#1f2330"/>
       <text x="50%" y="50%" fill="#5b6072" font-family="sans-serif"
             font-size="14" text-anchor="middle" dominant-baseline="middle">
         No image
       </text>
     </svg>`,
  );

const getGameImageUrl = (gameID: string) =>
  `https://bsw-dk1.pragmaticplay.net/game_pic/square/200/${gameID}.png`;

const GameCard = ({ game }: Props) => {
  const handleImageError = (event: SyntheticEvent<HTMLImageElement>) => {
    const img = event.currentTarget;
    if (img.src !== FALLBACK_IMAGE) {
      img.src = FALLBACK_IMAGE;
    }
  };

  return (
    <article className={styles.card}>
      <img
        className={styles.image}
        src={getGameImageUrl(game.gameID)}
        alt={game.gameName}
        loading="lazy"
        onError={handleImageError}
      />

      <p className={styles.title}>{game.gameName}</p>
    </article>
  );
};

export default GameCard;
