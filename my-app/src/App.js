import React from "react";
import styled, { createGlobalStyle } from "styled-components";

// === Глобальні стилі ===
const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: sans-serif;
    background: #f3f3f3;
    padding: 20px;
  }
`;

// === Стиль картки ===
const Card = styled.div`
  width: 250px;
  padding: 15px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
`;

const Img = styled.img`
  width: 100%;
  border-radius: 10px;
  max-height:250px;
`;

const Title = styled.h3`
  font-size: 18px;
  margin: 10px 0;
`;

// === Difficulty компонент ===
const DifficultyTag = styled.div`
  display: inline-block;
  padding: 6px 10px;
  border-radius: 8px;
  font-size: 12px;

  background: ${({ level }) =>
    level === 0 ? "#d6ffd6" : level === 1 ? "#fff2b0" : "#ffb3b3"};

  border: 1px solid
    ${({ level }) =>
      level === 0 ? "#6ccf76" : level === 1 ? "#e6c24c" : "#ff6b6b"};

  font-weight: bold;
`;

const Difficulty = ({ value }) => {
  const text = ["Easy", "Medium", "Hard"];
  return <DifficultyTag level={value}>{text[value]}</DifficultyTag>;
};

// === Одна картка рецепта ===
const RecipeCard = ({ title, img, diff }) => {
  return (
    <Card>
      <Img src={img} alt={title} />
      <Title>{title}</Title>
      <Difficulty value={diff} />
    </Card>
  );
};

// === Контейнер списку ===
const List = styled.div`
  display: flex;
  gap: 20px;
`;

function App() {
  return (
    <>
      <GlobalStyle />
      <List>
        <RecipeCard
          title="Burger"
          img="https://assets.dots.live/misteram-public/01961518-f7c0-7029-b2ae-cd3f5b6a30cf.png"
          diff={0}
        />

        <RecipeCard
          title="Salad"
          img="https://saladswithanastasia.com/wp-content/uploads/2021/12/green-radish-salad-hero.webp"
          diff={1}
        />

        <RecipeCard
          title="Chicken Biryani"
          img="https://images.food52.com/VOfOuvcQe7fBeSqixNe1L-LhUBY=/d815e816-4664-472e-990b-d880be41499f--chicken-biryani-recipe.jpg"
          diff={2} // Hard — автоматично виділиться
        />
      </List>
    </>
  );
}

export default App;
