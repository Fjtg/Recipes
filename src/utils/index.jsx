export function useStyles(styles) {
  return (classNames) => {
    if (!classNames) return ''
    // "btn, btn-big, container"
    if (typeof classNames === 'string') {
      return classNames.split(' ').map(name => styles[name] || name).join(' ')
    }

    // ['btn', "btn-big", 'container']
    if (Array.isArray(classNames)) {
      return classNames.filter(Boolean).map(name => styles[name] || name).join(' ')
    }

    // {"btn": true, "btn-big": true, "container": true, "btn-cancel": false}
    if (typeof classNames === 'object') {
      return Object.entries(classNames)
        .filter(([_, condition]) => Boolean(condition))
        .map(([name]) => styles[name] || name).join(' ')
    }
  }
}