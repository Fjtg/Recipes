import React from 'react'
import styles from './index.module.scss'
import Button from '@/components/Button'
import { useStyles } from '@/utils'
import { useRecipeStore } from '@/status'
import { v4 as uuidv4 } from 'uuid'

const Editor = (props) => {
  const { className, ...rest } = props
  let { getSelectedRecipe, updateRecipe, selectRecipe } = useRecipeStore()

  const getClassName = useStyles(styles)
  const recipe = getSelectedRecipe()

  const { id, name, cookTime, servings, ingredients, instructions } = recipe || {}

  const handleChange = (newData) => {
    updateRecipe(id, newData)
  }

  const handleInstructionAdd = () => {
    handleChange({
      instructions: [...(instructions || []), '']
    })
  }

  const handleIngredientDelete = (ingredientId) => {
    handleChange({
      ingredients: ingredients?.filter((item) => item.id !== ingredientId)
    })
  }

  const handleIngredientAdd = () => {
    handleChange({
      ingredients: [...(ingredients || []), { id: uuidv4(), name: '', amount: '' }]
    })
  }

  return (
    <div className={getClassName('container')}>
      {/* Container Header */}
      <div className={getClassName('container_header')}>
        <span className={getClassName('container_title')}>Edit Recipe</span>
        <div>
          <Button className="btn-danger" onClick={() => selectRecipe(null)}>X</Button>
        </div>
      </div>

      {/* Contianer Context */}
      <div className={getClassName('sample_panel')}>
        {/* Name */}
        <div className={getClassName('panel_item')}>
          <label htmlFor="editor_name">Name</label>
          <input type="text" id="editor_name" value={name} onChange={e => handleChange({ name: e.target.value })} />
        </div>
        {/* Cook Time */}
        <div className={getClassName('panel_item')}>
          <label htmlFor="cook_time">Cook Time</label>
          <input type="text" id="cook_item" value={cookTime} onChange={e => handleChange({ cookTime: e.target.value })} />
        </div>
        {/* Servings */}
        <div className={getClassName('panel_item')}>
          <label htmlFor="servings">Servings</label>
          <input type="number" id="servings" value={servings} onChange={e => handleChange({ servings: +e.target.value })} />
        </div>
      </div>

      {/* Instructions */}
      <div className={getClassName('instructions_panel')}>
        <span className={getClassName('title')}>Instructions</span>
        {
          instructions?.map((instruction, index) => {
            const instructionId = `instruction-${index}`
            return (
              <div key={instructionId} className={getClassName('panel_item')}>
                <label htmlFor={instructionId}>{index + 1}:</label>
                <input type="text" id={instructionId} value={instruction}
                  onChange={e => handleChange({
                    instructions: instructions?.map((item, i) => i === index ? e.target.value : item)
                  })}
                />
                <Button className="btn-danger" onClick={() => handleChange({
                  instructions: instructions?.filter((item, i) => i !== index)
                })}>X</Button>
              </div>
            )
          })
        }
        <div className={getClassName('add')}>
          <Button onClick={handleInstructionAdd}>Add Instruction</Button>
        </div>
      </div>

      {/* Ingredients */}
      <div className={getClassName('ingredients_panel')}>
        <span className={getClassName('title')}>Ingredients: </span>
        <div className={getClassName('title_item')}>
          <label>Name</label>
          <label>Amount</label>
          <span className={getClassName('hidden')}>
            <Button className="btn-danger">X</Button>
          </span>
        </div>

        {
          ingredients?.map((ingredient, index) => {
            return (
              <div key={index} className={getClassName('panel_item')}>
                <input type="text" value={ingredient.name}
                  onChange={
                    e => {
                      handleChange({
                        ingredients: ingredients.map((info, i) => {
                          if (i === index) {
                            return {
                              ...info,
                              name: e.target.value
                            }
                          }
                          return info
                        })
                      })
                    }
                  }
                />
                <input type="text" value={ingredient.amount}
                  onChange={
                    e => {
                      handleChange({
                        ingredients: ingredients.map((info, i) => {
                          if (i === index) {
                            return {
                              ...info,
                              amount: e.target.value
                            }
                          }
                          return info
                        })
                      })
                    }
                  }
                />
                <Button className="btn-danger"
                  onClick={() => handleIngredientDelete(ingredient.id)}>X</Button>
              </div>
            )
          })
        }

        <div className={getClassName('add')}>
          <Button onClick={handleIngredientAdd}>Add Ingredient</Button>
        </div>
      </div>
    </div>
  )
}

export default Editor
