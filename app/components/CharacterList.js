"use client";

import CharacterCard from "./CharacterCard";
import styles from "./CharacterList.module.css";

export default function CharacterList({ characters }) {
  const safeCharacters = Array.isArray(characters) ? characters : [];

  return (
    <div className={styles.grid}>
      {safeCharacters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  );
}
