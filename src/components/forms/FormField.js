const FormField = ({
  label,
  name,
  value,
  onChange,
  error,
  type = 'text',
  placeholder,
  as = 'input',
  rows = 4,
}) => {
  const sharedProps = {
    id: name,
    name,
    value,
    onChange,
    placeholder,
    className: `input-field ${error ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-100' : ''}`,
  };

  return (
    <div>
      <label htmlFor={name} className="input-label">
        {label}
      </label>
      {as === 'textarea' ? (
        <textarea {...sharedProps} rows={rows} />
      ) : (
        <input {...sharedProps} type={type} />
      )}
      {error && <p className="mt-2 text-sm font-medium text-rose-600">{error}</p>}
    </div>
  );
};

export default FormField;
