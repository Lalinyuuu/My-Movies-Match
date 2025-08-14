export default function TextField({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder = "",
  error
}) {
  return (
    <div className="survey_field_group">
      {label && (
        <label htmlFor={name} className="survey_section_label">
          {label}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className={`survey_input_field${error ? " survey_input_field_error" : ""}`}
      />
      {error && <p className="survey_text_error survey_block_space_sm">{error}</p>}
    </div>
  );
}