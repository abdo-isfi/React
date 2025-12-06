import { useFormWizard } from "../context/FormWizardContext";

function Step2Preferences() {
  const {
    state: { data },
    dispatch,
  } = useFormWizard();

  function handleChange(e) {
    const { name, type, checked, value } = e.target;
    const newValue = type === "checkbox" ? checked : value;
    dispatch({ type: "UPDATE_FIELD", payload: { name, value: newValue } });
  }

  return (
    <div>
      <h2>Étape 2 : Préférences</h2>

      <div className="field checkbox-field">
        <label>
          <input
            type="checkbox"
            name="newsletter"
            checked={data.newsletter}
            onChange={handleChange}
          />
          S'abonner à la newsletter
        </label>
      </div>

      <div className="field">
        <span>Thème</span>
        <div className="options">
          <label>
            <input
              type="radio"
              name="theme"
              value="light"
              checked={data.theme === "light"}
              onChange={handleChange}
            />
            Clair
          </label>
          <label>
            <input
              type="radio"
              name="theme"
              value="dark"
              checked={data.theme === "dark"}
              onChange={handleChange}
            />
            Sombre
          </label>
        </div>
      </div>

      <div className="field">
        <label htmlFor="language">Langue</label>
        <select
          id="language"
          name="language"
          value={data.language}
          onChange={handleChange}
        >
          <option value="fr">Français</option>
          <option value="en">English</option>
        </select>
      </div>
    </div>
  );
}

export default Step2Preferences;
