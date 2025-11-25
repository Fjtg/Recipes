import React from "react"
import styles from "./index.module.scss"
import { useStyles } from '@/utils'

const Button = (props) => {
  const { className, ...rest } = props
  // "A B C" => {'btn': true, 'btn-primary': true, "A": true, "B": true, "C": true}
  const getClassName = useStyles(styles)

  const classNameObject = {
    "btn": true,
    "btn-primary": !className || (!className.includes('btn-danger') && !className.includes('btn-success') && !className.includes('btn-warning')),

    // "A B C" => ['A', 'B', 'C'] => {"A": true, "B": true, "C": true }
    ...(className?.split(' ').reduce((acc, cls) => ({ ...acc, [cls]: true }), {}))
  }
  console.log(classNameObject)
  const buttonClassName = getClassName({
    "btn": true,
    "btn-primary": !className || (!className.includes('btn-danger') && !className.includes('btn-success') && !className.includes('btn-warning')),

    // "A B C" => ['A', 'B', 'C'] => {"A": true, "B": true, "C": true }
    ...(className?.split(' ').reduce((acc, cls) => ({ ...acc, [cls]: true }), {}))
  })


  console.log(buttonClassName)


  return (
    <span className={buttonClassName} {...rest} />
  )
}

export default Button
