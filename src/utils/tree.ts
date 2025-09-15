export const reconcileTree = (tree: any[], arr: any[]) => {
  if (!tree?.length) {
    return arr
  }
  for (const item of tree) {
    arr.push(item)
    if (Array.isArray(item.children) && item.children.length > 0) {
      reconcileTree(item.children, arr)
    }
  }
  return arr
}

export const getAllTreeNode = (tree: any[]) => {
  return reconcileTree(tree, [])
}
