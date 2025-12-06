import "./App.css";
import { FormWizardProvider, useFormWizard } from "./context/FormWizardContext";
import Step1Personal from "./components/Step1Personal";
import Step2Preferences from "./components/Step2Preferences";
import Step3Summary from "./components/Step3Summary";
import WizardNavigation from "./components/WizardNavigation";

function WizardContent() {
  const {
    state: { step },
  } = useFormWizard();

  let content = null;

  if (step === 1) content = <Step1Personal />;
  if (step === 2) content = <Step2Preferences />;
  if (step === 3) content = <Step3Summary />;

  return (
    <div className="app">
      <h1>Assistant de création de profil</h1>
      {content}
      <WizardNavigation />
    </div>
  );
}

function App() {
  return (
    <FormWizardProvider>
      <WizardContent />
    </FormWizardProvider>
  );
}

export default App;
