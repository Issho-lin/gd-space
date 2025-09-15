/*
 * @Author: liuyue
 * @Date: 2023-05-10 11:17:24
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-05 17:12:50
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { AliasToken } from 'antd/es/theme/internal'

const ColorPrimaryLight = '#ea5532'
const ColorPrimaryDark = '#ea5532'

export const Light: Partial<AliasToken> = {
  colorPrimary: ColorPrimaryLight,
  colorPrimaryBg: '#ffffff',
  colorBgLayout: '#e5eef7',
  colorBgContainer: '#ffffff',
}

export const LightComponents = {
  Input: {
    colorBgContainer: '#ffffff',
    borderRadius: 4,
  },
  Select: {
    colorBgContainer: '#ffffff',
    borderRadius: 4,
  },
  DatePicker: {
    borderRadius: 4,
  },
  Cascader: {
    borderRadius: 4,
  },
  Button: {
    colorBgContainer: '#ffffff',
    borderRadius: 6,
  },
  Layout: {
    siderBg: '#ffffff',
  },
  Menu: {
    colorText: '#232323',
  },
  Switch: {
    colorPrimary: '#74E0A3',
  },
  Table: {
    headerBg: '#f2f7fb',
    headerBorderRadius: 4,
  },
  Divider: {
    colorSplit: '#ebf4fa',
  },
  Tabs: {
    itemColor: 'rgba(117, 113, 113, 1)',
    itemSelectedColor: 'rgba(59, 57, 57, 1)',
    itemHoverColor: 'rgba(59, 57, 57, 1)',
  },
  Steps: {
    algorithm: true,
  },
  Badge: {
    colorPrimary: '#1677ff',
  },
}

export const Dark: Partial<AliasToken> = {
  colorPrimary: ColorPrimaryDark,
  colorPrimaryBg: '#ffffff',
  colorBgLayout: '#020823',
  colorBgContainer: '#081c59',
}

export const DarkComponents = {
  Input: {
    colorBgContainer: 'transparent',
    colorBorder: '#2C4CAE',
    controlOutline: ColorPrimaryDark,
    controlOutlineWidth: 1,
    colorIcon: '#2866C5',
    borderRadius: 4,
  },
  Select: {
    colorBgContainer: 'transparent',
    colorBorder: '#2C4CAE',
    colorBgElevated: '#1a3790',
    controlOutline: ColorPrimaryDark,
    controlOutlineWidth: 1,
    colorIcon: '#2866C5',
    borderRadius: 4,
  },
  DatePicker: {
    colorBgContainer: 'transparent',
    colorBorder: '#2C4CAE',
    colorBgElevated: '#1a3790',
    controlOutline: ColorPrimaryDark,
    controlOutlineWidth: 1,
    colorIcon: '#2866C5',
    controlItemBgActive: 'rgba(42, 105, 219, 0.5)',
    borderRadius: 4,
  },
  Button: {
    colorBgContainer: 'transparent',
    defaultBg: '#1A3790',
    defaultBorderColor: '#1A3790',
    defaultActiveColor: '#ffffff',
    defaultActiveBorderColor: '#1A3790',
    defaultActiveBg: '#1A3790',
    defaultHoverBg: '#1A3790',
    defaultHoverBorderColor: '#1A3790',
    defaultHoverColor: '#ffffff',
  },
  Layout: {
    siderBg: '#00124a',
  },
  Table: {
    headerBg: '#1A3790',
    borderColor: '#053D85',
    headerBorderRadius: 4,
    headerSplitColor: 'transparent',
    rowHoverBg: 'transparent',
    filterDropdownBg: '#1b3792',
  },
  Dropdown: {
    colorBgElevated: '#1b3792',
  },
  Menu: {
    itemActiveBg: 'transparent',
    colorBgElevated: '#00124a',
    itemSelectedBg: ColorPrimaryDark,
    itemSelectedColor: '#ffffff',
  },
  Drawer: {
    colorBgElevated: '#0d2464',
  },
  Pagination: {
    itemActiveBg: ColorPrimaryDark,
  },
  Switch: {
    colorPrimary: '#74E0A3',
  },
  Divider: {
    colorSplit: 'rgba(242, 242, 242, 0.2)',
  },
  Checkbox: {
    colorBorder: '#2C4CAE',
    colorBgContainer: 'transparent',
  },
  Radio: {
    colorBorder: '#2C4CAE',
    colorBgContainer: 'transparent',
  },
  InputNumber: {
    colorBorder: '#2C4CAE',
    colorBgContainer: 'transparent',
    controlOutline: ColorPrimaryDark,
    controlOutlineWidth: 1,
  },
  Tree: {
    colorBorder: '#2C4CAE',
    colorBgContainer: 'transparent',
  },
  Timeline: {
    tailColor: 'rgba(242, 242, 242, 0.2)',
  },
  Card: {
    colorBgContainer: '#0D2464',
    colorBorderSecondary: '#1a3790',
  },
  Tag: {
    colorBorder: 'rgba(242, 242, 242, 0.2)',
  },
  Descriptions: {
    colorSplit: 'rgba(242, 242, 242, 0.2)',
  },
  TreeSelect: {
    colorBorder: '#2C4CAE',
    colorBgContainer: 'transparent',
    colorBgElevated: 'transparent',
  },
  Cascader: {
    colorBorder: '#2C4CAE',
    colorBgContainer: 'transparent',
    optionSelectedBg: '#2c4799',
    borderRadius: 4,
  },
  Notification: {
    colorBgElevated: 'rgba(2, 8, 35, 0.6)',
  },
  Tabs: {
    itemColor: 'rgba(255, 255, 255, 0.74)',
    itemSelectedColor: 'rgba(255, 255, 255, 1)',
    itemHoverColor: 'rgba(255, 255, 255, 1)',
  },
  Steps: {
    colorPrimary: ColorPrimaryDark,
  },
  Badge: {
    colorPrimary: '#1677ff',
  },
}
