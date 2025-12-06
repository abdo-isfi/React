import { useFormWizard } from "../context/FormWizardContext";

function WizardNavigation() {
  const {
    state: { step },
    dispatch,
  } = useFormWizard();

  function handlePrevious() {
    dispatch({ type: "PREVIOUS_STEP" });
  }

  function handleNext() {
    dispatch({ type: "NEXT_STEP" });
  }

  return (
    <div className="wizard-nav">
      <button onClick={handlePrevious} disabled={step === 1}>
        Précédent
      </button>
      <span>Étape {step} / 3</span>
      <button onClick={handleNext} disabled={step === 3}>
        Suivant
      </button>
    </div>
  );
}

export default WizardNavigation;
