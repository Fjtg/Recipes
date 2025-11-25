import React from "react";
import styles from "./index.module.scss";
import { useStyles } from "@/utils";
import Button from "@/components/Button";

const Header = (props) => {
  const { header_info, id, deleteHandler, className, ...rest } = props;
  const getClassName = useStyles(styles);

  const headerClassName = getClassName(className);

  return (
    <>
      <div className={getClassName("recipe_header")} {...rest}>
        <h3 className={getClassName("recipe_title")}>{header_info}</h3>

        <div className={getClassName("recipe-btn-group")}>
          <Button
            className="btn-danger"
            onClick={(e) => {
              e.stopPropagation();
              deleteHandler(id);
            }}
          >
            Delete
          </Button>
        </div>
      </div>
    </>
  );
};

export default Header;
