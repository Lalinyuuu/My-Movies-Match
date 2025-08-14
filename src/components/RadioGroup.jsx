export default function RadioGroup({
  name,
  label,
  options = [],
  value,
  onChange,
  error,
  className = ""
}) {
  return (
    <div className={`survey_radio_group ${className}`}>
      {label && (
        <div className="survey_block_space_sm">
          <label className="survey_section_label">{label}</label>
          {error && <p className="survey_text_error">{error}</p>}
        </div>
      )}

      <div className={`survey_radio_grid ${error ? "survey_radio_group_error" : ""}`}>
        {options.map((opt) => (
          <label key={opt.id} className="survey_radio_row">
            <input
              type="radio"
              name={name}
              value={opt.id}
              checked={value === opt.id}
              onChange={(e) => onChange?.(e.target.value)}
              className="survey_input_radio"
            />
            <div className="survey_radio_card">
              <p className="survey_movie_title">{opt.title}</p>
              <p className="survey_movie_meta">
                {opt.year} • {opt.director}
              </p>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}