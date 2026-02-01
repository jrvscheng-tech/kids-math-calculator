export function NumberPad({ onDigit, onClear, onDelete, onSubmit, playSound }) {
  const handleDigit = (digit) => {
    playSound?.('click')
    onDigit(digit)
  }

  const handleClear = () => {
    playSound?.('click')
    onClear()
  }

  const handleDelete = () => {
    playSound?.('click')
    onDelete()
  }

  const handleSubmit = () => {
    playSound?.('click')
    onSubmit()
  }

  return (
    <div 
      className="grid grid-cols-3 gap-3 max-w-xs mx-auto"
      data-testid="number-pad"
    >
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
        <button
          key={num}
          className="kid-button number-btn"
          onClick={() => handleDigit(String(num))}
          data-testid={`digit-${num}`}
        >
          {num}
        </button>
      ))}
      
      <button
        className="kid-button op-btn text-xl"
        onClick={handleClear}
        data-testid="clear-btn"
        aria-label="清除"
      >
        🗑️
      </button>
      
      <button
        className="kid-button number-btn"
        onClick={() => handleDigit('0')}
        data-testid="digit-0"
      >
        0
      </button>
      
      <button
        className="kid-button op-btn text-xl"
        onClick={handleDelete}
        data-testid="delete-btn"
        aria-label="刪除"
      >
        ⬅️
      </button>
      
      <button
        className="kid-button submit-btn col-span-3 mt-2"
        onClick={handleSubmit}
        data-testid="submit-btn"
      >
        ✔️ 確定
      </button>
    </div>
  )
}
