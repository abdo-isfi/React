import { useFormWizard } from "../context/FormWizardContext";

function Step3Summary() {
  const {
    state: { data },
  } = useFormWizard();

  function handleConfirm() {
    // Pour l'instant, on affiche simplement les données dans la console.
    console.log("Profil confirmé :", data);
    alert("Profil confirmé ! Consulte la console pour voir les données.");
  }

  return (
    <div>
      <h2>Étape 3 : Récapitulatif</h2>
      <ul className="summary-list">
        <li>
          <strong>Prénom :</strong> {data.firstName || "-"}
        </li>
        <li>
          <strong>Nom :</strong> {data.lastName || "-"}
        </li>
        <li>
          <strong>Email :</strong> {data.email || "-"}
        </li>
        <li>
          <strong>Newsletter :</strong> {data.newsletter ? "Oui" : "Non"}
        </li>
        <li>
          <strong>Thème :</strong> {data.theme === "light" ? "Clair" : "Sombre"}
        </li>
        <li>
          <strong>Langue :</strong>{" "}
          {data.language === "fr" ? "Français" : "English"}
        </li>
      </ul>
      <button className="primary" onClick={handleConfirm}>
        Confirmer
      </button>
    </div>
  );
}

export default Step3Summary;
