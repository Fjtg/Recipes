import React from 'react'
import styles from './index.module.scss'
import { useStyles } from '@/utils'

const Ingredient = (props) => {

  const { ingredients, className, ...rest } = props

  const getClassName = useStyles(styles)

  return (
    <div className={getClassName('ingredients')}>
      <span className={getClassName('ingredient_title')}>Ingredients:</span>
      <div className={getClassName('ingredient_grid_item')}>
      {
        Array.isArray(ingredients) && ingredients.map((info, index) => {
          return (
            <React.Fragment key={index}>
              <span className={getClassName('ingredient_name')}>{info.name}</span>
              <span className={getClassName('ingredient_amount')}>{info.amount}</span>
            </React.Fragment>
          )
        })
      }
      </div>
    </div>
  )
}

export default Ingredient
