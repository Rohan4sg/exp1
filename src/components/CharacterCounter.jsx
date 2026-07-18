function CharacterCounter({ currentLength, maxLength }) {
  return (
    <div className="counter">
      Characters : {currentLength} / {maxLength}
    </div>
  );
}

export default CharacterCounter;