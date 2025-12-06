import { useFormWizard } from "../context/FormWizardContext";

function Step1Personal() {
  const {
    state: { data },
    dispatch,
  } = useFormWizard();

  function handleChange(e) {
    const { name, value } = e.target;
    dispatch({ type: "UPDATE_FIELD", payload: { name, value } });
  }

  return (
    <div>
      <h2>Étape 1 : Informations personnelles</h2>
      <div className="field">
        <label htmlFor="firstName">Prénom</label>
        <input
          id="firstName"
          name="firstName"
          type="text"
          value={data.firstName}
          onChange={handleChange}
        />
      </div>
      <div className="field">
        <label htmlFor="lastName">Nom</label>
        <input
          id="lastName"
          name="lastName"
          type="text"
          value={data.lastName}
          onChange={handleChange}
        />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={data.email}
          onChange={handleChange}
        />
      </div>
    </div>
  );
}

export default Step1Personal;
