import React, { createContext, useContext, useState, useCallback } from "react";
import type { ReactNode } from "react";

interface AlertMessage {
  message: string;
  negative?: boolean;
  animated?: boolean;
}

interface AlertContextType {
  alertMessage: AlertMessage | null;
  showAlert: (message: string, negative?: boolean, animated?: boolean) => void;
  clearAlert: () => void;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export const AlertProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [alertMessage, setAlertMessage] = useState<AlertMessage | null>(null);

  const showAlert = useCallback((message: string, negative = false, animated = false) => {
    setAlertMessage({ message, negative, animated });
  }, []);

  const clearAlert = useCallback(() => {
    setAlertMessage(null);
  }, []);

  return (
    <AlertContext.Provider value={{ alertMessage, showAlert, clearAlert }}>
      {children}
    </AlertContext.Provider>
  );
};

export const useAlert = () => {
  const context = useContext(AlertContext);
  if (context === undefined) {
    throw new Error("useAlert must be used within an AlertProvider");
  }
  return context;
};
