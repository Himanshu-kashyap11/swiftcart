const QuantitySelector = ({ value, max, min = 1, onChange }) => {
  const handleManualChange = (event) => {
    const nextValue = Number(event.target.value);

    if (Number.isNaN(nextValue)) {
      return;
    }

    onChange(nextValue);
  };

  return (
    <div className="inline-flex items-center rounded-full border border-slate-200 bg-white p-1 shadow-sm">
      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center rounded-full text-lg font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-300"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
      >
        -
      </button>
      <input
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={handleManualChange}
        className="w-14 border-none bg-transparent text-center text-sm font-semibold text-slate-900 outline-none"
      />
      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center rounded-full text-lg font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-300"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
      >
        +
      </button>
    </div>
  );
};

export default QuantitySelector;
