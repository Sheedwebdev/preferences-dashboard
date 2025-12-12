import React from "react";
import useLocalStorage from "../../hooks/useLocalStorage";
import styled from 'styled-components';

  function ThemePreference() {
  // default to "light"
  const [theme, setTheme] = useLocalStorage("theme", "light");

  return (
    <div style={{ marginBottom: 12 }}>
      <Label>
        Theme:
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          style={{ marginLeft: 8 }}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="system">System</option>
        </select>
      </Label>
    </div>
  );
}

const Label = styled.label`
font-size: 1.25rem;
font-weight: 500;
`;

export default ThemePreference;