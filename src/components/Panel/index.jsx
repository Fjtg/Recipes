import React from "react";
import styles from "./index.module.scss";
import { useStyles } from "@/utils";
import Instruction from '@/components/Instruction'
import Ingredient from '@/components/Ingredient'

const Panel = (props) => {
  const { cookTime, servings, instructions, ingredients, className, ...rest } =
    props;

  const getClassName = useStyles(styles);
  const panelClassName = getClassName({
    panel: true,
    ...className
      ?.split(" ")
      .reduce((acc, cls) => ({ ...acc, [cls]: true }), {}),
  });
  return (
    <div className={panelClassName} {...rest}>
      <div>
        <span className={getClassName("title")}>Cook Time: </span>
        <span>{cookTime}</span>
      </div>
      <div>
        <span className={getClassName("title")}>Servings: </span>
        <span>{servings}</span>
      </div>
      <Instruction instructions={instructions}/>
      <Ingredient ingredients={ingredients}/>
    </div>
  );
};

export default Panel;
