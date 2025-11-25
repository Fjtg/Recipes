import React from "react";
import styles from "./index.module.scss";
import { useStyles } from "@/utils";
import { useRecipeStore } from "@/status";
import Button from "@/components/Button";
import Header from "@/components/Header";
import Panel from "@/components/Panel";

const Recipe = (props) => {
  const { id, name, servings, cookTime, instructions, ingredients, className } =
    props;
  const { selectedRecipeId, lastSelectedRecipeId, selectRecipe, deleteRecipe } =
    useRecipeStore();

  const getClassName = useStyles(styles);

  const recipeClassName = getClassName({
    recipe: true,
    chosen: selectedRecipeId === id ? true : false,
    "last-chosen": lastSelectedRecipeId === id ? true : false,
    ...className
      ?.split(" ")
      .reduce((acc, cls) => ({ ...acc, [cls]: true }), {}),
  });

  return (
    <div className={getClassName("recipe_border")}>
      <div className={recipeClassName} onClick={() => selectRecipe(id)}>
        <Header header_info={name} id={id} deleteHandler={deleteRecipe} />
        <Panel
          servings={servings}
          cookTime={cookTime}
          instructions={instructions}
          ingredients={ingredients}
        />
      </div>
    </div>
  );
};

const RecipeList = () => {
  const { recipes, addRecipe } = useRecipeStore();

  const getClassName = useStyles(styles);

  const ref = React.useRef();

  const [newAddRecipe, setNewAddRecipe] = React.useState(false);

  const addRecipesHandle = () => {
    addRecipe();
    setNewAddRecipe(true);
  };

  React.useEffect(() => {
    if (newAddRecipe) {
      setTimeout(() => {
        ref.current.scrollIntoView({
          behavior: "smooth",
          block: "end",
        });
        setNewAddRecipe(false);
      });
    }
  }, [newAddRecipe]);

  return (
    <div className={getClassName("container")}>
      {/* Title */}
      <div className={getClassName("title")}>
        <span>Topcoder Recipes</span>
      </div>

      <div className={getClassName("add")}>
        <Button className="btn btn-big" onClick={addRecipesHandle}>
          Add Recipe
        </Button>
      </div>

      <div>
        {recipes.map((recipe) => {
          return <Recipe key={recipe.id} {...recipe} />;
        })}
      </div>

      <div className={getClassName("add")}>
        <Button className="btn btn-big" onClick={addRecipesHandle}>
          Add Recipe
        </Button>
      </div>

      <div className={getClassName("the-end")} ref={ref}></div>
    </div>
  );
};

export default RecipeList;
