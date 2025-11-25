import React from 'react'
import styles from './index.module.scss'
import { useStyles } from '@/utils'

const Instruction = (props) => {

  const { instructions, className, ...rest } = props

  const getClassName = useStyles(styles)

  return (
    <div className={getClassName('instruction')}>
      <span className={getClassName('instruction_title')}>Instructions:</span>
      {
        Array.isArray(instructions) && instructions.map((info, index) => {
          return (
            <span key={index} className={getClassName('instruction_item')}>{info}</span>
          )
        })
      }
    </div>
  )
}

export default Instruction