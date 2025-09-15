import { MenuProps } from 'antd'
export enum MenuKey {
  SIBLING = 'sibling',
  CHILDREN = 'children',
  TEMP = 'template',
  DETAIL = 'detail',
  CUT = 'cut',
  PASTE = 'paste',
  DELETE = 'delete',
}
export enum DirKey {
  LR = 'LR',
  TB = 'TB',
}
export const useMenu: (isRoot?: boolean) => MenuProps['items'] = (isRoot = false) => {
  return [
    { key: MenuKey.SIBLING, label: '添加同级分项', disabled: isRoot },
    { key: MenuKey.CHILDREN, label: '添加子级分项' },
    { key: MenuKey.TEMP, label: '复制模板添加' },
    { key: MenuKey.DETAIL, label: '进入分项' },
    { key: MenuKey.CUT, label: '剪切', disabled: isRoot },
    { key: MenuKey.PASTE, label: '粘贴' },
    { key: MenuKey.DELETE, label: '删除', danger: true, disabled: isRoot },
  ]
}
