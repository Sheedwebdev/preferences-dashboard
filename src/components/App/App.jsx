import React  from 'react';
import ThemePreference from '../ThemePreference';
import FontSizePreference from '../FontSizePreference';
import LanguagePreference from '../LanguagePreference';
import styled from 'styled-components';

  function App() {
    return (
      <>
        <Wrapper>
          <h1>Preferences</h1>
          <PreferencesContainer>
            <ThemePreference />
            <FontSizePreference />
            <LanguagePreference />
          </PreferencesContainer>
        </Wrapper>
      </>
    );
  }

  const PreferencesContainer = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 30px;
    min-width: fit-content;
    min-height: fit-content;
    background-color: hsl(180deg 100% 45%);
    border-radius: 20px;
    padding: 30px;
  `;

  const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    width: 100vw;
    min-height: 100vh;
  `;

export default App;