import styles from './SearchGames.module.scss';

interface SearchGamesProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
}

const SearchGames = ({ id, value, onChange }: SearchGamesProps) => {
  return (
    <div className={styles.wrapper}>
      <svg
        className={styles.icon}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
        <path
          d="M20 20L16 16"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <input
        id={id}
        className={styles.input}
        type="search"
        placeholder="Search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};

export default SearchGames;
