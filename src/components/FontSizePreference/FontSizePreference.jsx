import React from "react";
import useLocalStorage from "../../hooks/useLocalStorage";
import styled from 'styled-components';

  function FontSizePreference() {
  // default to "medium"
  const [fontSize, setFontSize] = useLocalStorage("fontSize", "medium");

  return (
    <div style={{ marginBottom: 12 }}>
      <Label>
        Font size:
        <select
          value={fontSize}
          onChange={(e) => setFontSize(e.target.value)}
          style={{ marginLeft: 8 }}
        >
          <option value="small">Small</option>
          <option value="medium">Medium</option>
          <option value="large">Large</option>
        </select>
      </Label>
    </div>
  );
}

 const Label = styled.label`
   font-size: 1.25rem;
   font-weight: 500;
 `;

export default FontSizePreference;