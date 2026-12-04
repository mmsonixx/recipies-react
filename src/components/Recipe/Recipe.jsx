import recipes  from "../../data/recipies.json";
import { RecipeInfo } from "../RecipeInfo/RecipeInfo";
import { RecipeListStyle } from "./Recipe.styled";

export const Recipe = () => (
  <>
    <RecipeListStyle>
      {recipes.map((recipe) => (
      <RecipeInfo  key={recipe.id} resipe={recipe}/>
      ))}
    </RecipeListStyle>
  </>
);

