import PropTypes from "prop-types";
import * as Icons from "react-icons/fa";
import { RecepiInfoStyle } from "./RecipeInfo.styled";
export const RecipeInfo = ({ resipe }) => (
  <RecepiInfoStyle $primary>
    <div>
    <h2>
      {resipe.title} <Icons.FaBacteria />
    </h2>
    <p>Час готування: {resipe.cookingTime} хвилин</p>
    <p>Складність {resipe.difficulty}</p>
    <img src={resipe.image} alt={resipe.title} />
    </div>
    <div>
    <p>Інгредієнти:</p>
    <ul>
      {resipe.ingredients.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
    </div>
    <div>
    <p>Інструкція приготування:</p>
    <ol>
      {resipe.instructions.map((step, index) => (
        <li key={index}>{step}</li>
      ))}
    </ol>
    </div>
  </RecepiInfoStyle>
);

RecipeInfo.PropTypes = {
  resipe: PropTypes.shape({
    title: PropTypes.string.isRequired,
    cookingTime: PropTypes.number,
    difficulty: PropTypes.number,
    image: PropTypes.string,
    ingredients: PropTypes.array,
    instructions: PropTypes.array,
  }),
};
