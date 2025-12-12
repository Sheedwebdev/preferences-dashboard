import React from "react";
import useLocalStorage from "../../hooks/useLocalStorage";
import styled from 'styled-components';

  function LanguagePreference() {
  // default to "en"
  const [language, setLanguage] = useLocalStorage("language", "en");

  return (
    <div style={{ marginBottom: 12 }}>
      <Label>
        Language:
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          style={{ marginLeft: 8 }}
        >
          <option value="en">English</option>
          <option value="es">Español</option>
          <option value="fr">Français</option>
        </select>
      </Label>
    </div>
  );
}

const Label = styled.label`
font-size: 1.25rem;
font-weight: 500;
`;

export default LanguagePreference;