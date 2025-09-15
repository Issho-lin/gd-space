/*
 * @Author: linqibin
 * @Date: 2024-11-04 11:33:55
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-18 15:37:08
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useStyleStore } from '@store/style'
import * as VTable from '@visactor/vtable'
import { InputEditor } from '@visactor/vtable-editors'
import { useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import React from 'react'

const input_editor = new InputEditor()
VTable.register.editor('input-editor', input_editor)

const EditTable: React.ForwardRefRenderFunction<any, { columns: any[]; records: any[] }> = (
  { columns, records },
  ref,
) => {
  const tableInstance = useRef<VTable.ListTable>()

  const theme = useStyleStore((state) => state.theme)

  const Color = useMemo(() => {
    if (theme === 'light') {
      return {
        headerBgColor: '#f2f7fb',
        borderColor: '#f0f0f0',
        color: '#333333',
        scrollSliderColor: '#a1b4c4',
      }
    }
    return {
      headerBgColor: '#1a3790',
      borderColor: '#053D85',
      color: '#ffffff',
      scrollSliderColor: '#50638a',
    }
  }, [theme])

  const themeConfig = useMemo<VTable.TYPES.ITableThemeDefine>(() => {
    return {
      underlayBackgroundColor: 'transparent',
      cellInnerBorder: false,
      headerStyle: {
        bgColor: Color.headerBgColor,
        fontSize: 14,
        fontWeight: 600,
        borderColor: Color.borderColor,
        borderLineWidth: 1,
        lineHeight: 26,
        color: Color.color,
      },
      bodyStyle: {
        bgColor: 'transparent',
        fontSize: 14,
        borderColor: Color.borderColor,
        borderLineWidth: 1,
        lineHeight: 22,
        color: Color.color,
      },
      scrollStyle: {
        visible: 'always',
        scrollSliderColor: Color.scrollSliderColor,
      },
    }
  }, [Color])

  useEffect(() => {
    // if (tableInstance.current) {
    //   return
    // }
    const option: VTable.ListTableConstructorOptions = {
      container: document.getElementById('price_scheme_1'),
      records,
      columns,
      enableLineBreak: true,
      autoWrapText: true,
      limitMaxAutoWidth: 600,
      widthMode: columns.length > 9 ? 'autoWidth' : 'adaptive',
      heightMode: 'autoHeight',
      editCellTrigger: ['doubleclick', 'keydown'],
      keyboardOptions: {
        copySelected: true,
        pasteValueToCell: true,
        selectAllOnCtrlA: true,
      },
      theme: themeConfig,
    }
    tableInstance.current = new VTable.ListTable(option)
    tableInstance.current.on('change_cell_value', (arg) => {
      console.log(arg)
    })
  }, [columns, records, themeConfig])

  useEffect(() => {
    if (!tableInstance.current) {
      return
    }
    tableInstance.current.updateTheme(themeConfig)
  }, [themeConfig])

  const getValues = () => {
    return tableInstance.current?.records
  }

  useImperativeHandle(ref, () => ({ getValues }))

  return <div id="price_scheme_1" style={{ width: 905, height: 350 }} />
}
export default React.forwardRef(EditTable)
