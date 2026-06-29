import styles from './FilterGames.module.scss';

interface FilterGamesProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}

const FilterGames = ({ id, value, onChange, options }: FilterGamesProps) => {
  return (
    <select
      id={id}
      className={styles.select}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">All</option>

      {options.map((type) => (
        <option key={type} value={type}>
          {type.toUpperCase()}
        </option>
      ))}
    </select>
  );
};

export default FilterGames;
