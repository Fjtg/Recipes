import React from "react";

import RecipeList from "@/components/Recipe";
import EditorPanel from "@/components/Editor";

import { useRecipeStore } from "@/status";
const App = () => {
  const { selectedRecipeId } = useRecipeStore();

  return (
    <>
      <RecipeList />
      {selectedRecipeId && <EditorPanel />}
    </>
  );
};

export default App;
