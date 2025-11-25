import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { v4 as uuidV4 } from "uuid";
import { persist, devtools } from "zustand/middleware";

const sampleRecipes = [
  {
    id: uuidV4(),
    name: "Plain Chicken",
    servings: 3,
    cookTime: "2:45",
    instructions: ["Put salt on Chicken", "Put chicken in oven", "Eat chicken"],
    ingredients: [
      {
        id: uuidV4(),
        name: "Chicken",
        amount: "2 Pounds",
      },
      {
        id: uuidV4(),
        name: "Salt",
        amount: "1 Tbs",
      },
    ],
  },
  {
    id: uuidV4(),
    name: "Plain Pork",
    servings: 5,
    cookTime: "0:45",
    instructions: ["Put paprika on Pork", "Put pork in oven", "Eat pork"],
    ingredients: [
      {
        id: uuidV4(),
        name: "Pork",
        amount: "2 Pounds",
      },
      {
        id: uuidV4(),
        name: "Paprika",
        amount: "2 Tbs",
      },
    ],
  },
  {
    id: uuidV4(),
    name: "Plain Apple Pai",
    servings: 10,
    cookTime: "3:45",
    instructions: ["Put apples in pie", "Put pie in oven", "Eat pie"],
    ingredients: [
      {
        id: uuidV4(),
        name: "Pork",
        amount: "2 Pounds",
      },
      {
        id: uuidV4(),
        name: "Paprika",
        amount: "2 Tbs",
      },
    ],
  },
];

export const useRecipeStore = create(
  persist(
    devtools(
      immer((set, get) => ({
        recipes: sampleRecipes, // 所有的recipes
        selectedRecipeId: null, // 这是我们当前选中的recipe id
        lastSelectedRecipeId: null, // 这是我们上一次选中的recipe id

        addRecipe: () => {
          // 添加一个新的recipe
          set((state) => {
            const newRecipe = {
              id: uuidV4(),
              name: "",
              servings: 0,
              cookTime: "1:00",
              instructions: ["Instruction 1", "Instruction 2", "Instruction 3"],
              ingredients: [
                {
                  id: uuidV4(),
                  name: "Ingredients 1",
                  amount: "1 Tab",
                },
                {
                  id: uuidV4(),
                  name: "Ingredients 2",
                  amount: "2 Tbs",
                },
              ],
            };
            state.recipes.push(newRecipe);
            state.selectedRecipeId = newRecipe.id;
          });
        },

        updateRecipe: (id, recipe_change) => {
          //更新一个recipe
          set((state) => {
            const recipeIndex = state.recipes.findIndex(
              (recipe) => recipe.id === id
            );

            if (recipeIndex !== -1) {
              state.recipes[recipeIndex] = {
                ...state.recipes[recipeIndex],
                ...recipe_change,
              };
            }
          });
        },

        deleteRecipe: (id) => {
          // 删除一个Recipe
          set((state) => {
            state.recipes = state.recipes.filter((recipe) => recipe.id !== id);
            if (state.selectedRecipeId === id) {
              state.selectedRecipeId = null;
            }
          });
        },

        getSelectedRecipe: () => {
          //通过ID找到你选中的那个Recipe
          const { recipes, selectedRecipeId } = get();
          return recipes.find((recipe) => recipe.id === selectedRecipeId);
        },

        selectRecipe: (id) => {
          //当选中了某个Recipe之后的状态变化
          set((state) => {
            if (!state.selectedRecipeId && id === state.lastSelectedRecipeId) {
              state.lastSelectedRecipeId = null;
            } else if (
              state.selectedRecipeId &&
              id !== state.selectedRecipeId
            ) {
              state.lastSelectedRecipeId = state.selectedRecipeId;
            }
            state.selectedRecipeId = id;
          });
        },

        setSelectedRecipeId: (id) => {
          set((state) => {
            state.selectRecipe(id);
          });
        },

        deleteSelectedRecipeId: () => {
          set((state) => {
            state.selectRecipe(null);
          });
        },
      })),
      {
        name: "recipe-store",
        enabled: process.env.NODE_ENV === "development",
      }
    ),
    {
      name: "recipe-storage",
      partialize: (state) => ({
        recipes: state.recipes,
        selectedRecipeId: state.selectedRecipeId,
        lastSelectedRecipeId: state.lastSelectedRecipeId,
      }),
    }
  )
);
