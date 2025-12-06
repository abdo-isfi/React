import { createContext, useContext, useReducer } from "react";

const initialState = {
  step: 1,
  data: {
    firstName: "",
    lastName: "",
    email: "",
    newsletter: false,
    theme: "light",
    language: "fr",
  },
};

function formWizardReducer(state, action) {
  switch (action.type) {
    case "NEXT_STEP": {
      const nextStep = Math.min(3, state.step + 1);
      return { ...state, step: nextStep };
    }
    case "PREVIOUS_STEP": {
      const prevStep = Math.max(1, state.step - 1);
      return { ...state, step: prevStep };
    }
    case "UPDATE_FIELD": {
      const { name, value } = action.payload;
      return {
        ...state,
        data: {
          ...state.data,
          [name]: value,
        },
      };
    }
    case "RESET_FORM": {
      return initialState;
    }
    default:
      return state;
  }
}

const FormWizardContext = createContext();

export function FormWizardProvider({ children }) {
  const [state, dispatch] = useReducer(formWizardReducer, initialState);

  const value = { state, dispatch };

  return (
    <FormWizardContext.Provider value={value}>
      {children}
    </FormWizardContext.Provider>
  );
}

export function useFormWizard() {
  const context = useContext(FormWizardContext);
  if (!context) {
    throw new Error("useFormWizard must be used within a FormWizardProvider");
  }
  return context;
}
