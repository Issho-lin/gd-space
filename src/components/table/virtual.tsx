import { Table } from 'antd'
import type { TableProps } from 'antd'
import classNames from 'classnames'
import ResizeObserver from 'rc-resize-observer'
import React, { useEffect, useRef, useState } from 'react'
import { VariableSizeGrid as Grid } from 'react-window'
import './virtual.less'
import { Empty } from '@components'

const VirtualTable = <RecordType extends Record<any, any>>(
  props: TableProps<RecordType> & {
    rowHeight?: number
  },
) => {
  const { columns, scroll, rowHeight = 54 } = props
  const [tableWidth, setTableWidth] = useState(0)

  const widthColumnCount = columns!.filter(({ width }) => !width).length
  const widthColumnSum = columns!.reduce((acc, { width }) => acc + (width ? +width : 0), 0)
  const mergedColumns = columns!.map((column) => {
    if (column.width) {
      return column
    }
    return {
      ...column,
      width: Math.floor((tableWidth - widthColumnSum - 16) / widthColumnCount),
    }
  })

  const gridRef = useRef<any>()

  const [connectObject] = useState<any>(() => {
    const obj = {}
    Object.defineProperty(obj, 'scrollLeft', {
      get: () => {
        if (gridRef.current) {
          return gridRef.current?.state?.scrollLeft
        }
        return null
      },
      set: (scrollLeft: number) => {
        if (gridRef.current) {
          gridRef.current.scrollTo({ scrollLeft })
        }
      },
    })

    return obj
  })

  const resetVirtualGrid = () => {
    gridRef.current?.resetAfterIndices({
      columnIndex: 0,
      shouldForceUpdate: true,
    })
  }

  useEffect(() => resetVirtualGrid, [tableWidth])

  const renderVirtualList = (
    rawData: Record<any, any>[],
    { scrollbarSize, ref, onScroll }: any,
  ) => {
    ref.current = connectObject
    const totalHeight = rawData.length * rowHeight

    console.log('rawData', rawData)
    if (!rawData.length) {
      return (
        <div className="virtual_empty_box">
          <Empty />
        </div>
      )
    }

    return (
      <Grid
        ref={gridRef}
        className="virtual-grid"
        columnCount={mergedColumns.length}
        columnWidth={(index: number) => {
          const { width } = mergedColumns[index]
          // @ts-ignore
          return totalHeight > scroll!.y! && index === mergedColumns.length - 1
            ? (width as number) - scrollbarSize - 1
            : (width as number)
        }}
        height={scroll!.y as number}
        rowCount={rawData.length}
        rowHeight={() => rowHeight}
        width={tableWidth}
        onScroll={({ scrollLeft }: { scrollLeft: number }) => {
          onScroll({ scrollLeft })
        }}
      >
        {({
          columnIndex,
          rowIndex,
          style,
        }: {
          columnIndex: number
          rowIndex: number
          style: React.CSSProperties
        }) => {
          //   console.log(rawData[rowIndex], mergedColumns[columnIndex]?.render)
          const cellProps = mergedColumns[columnIndex]?.onCell?.(rawData[rowIndex]) || {}
          if (mergedColumns[columnIndex]?.render) {
            return (
              <div
                {...cellProps}
                className={classNames(
                  'virtual-table-cell',
                  { 'bordered-cell': props.bordered },
                  {
                    'virtual-table-cell-last': columnIndex === mergedColumns.length - 1,
                  },
                  cellProps.className,
                )}
                style={{
                  lineHeight: `${rowHeight - 32}px`,
                  ...style,
                  ...cellProps.style,
                }}
              >
                {(mergedColumns[columnIndex] as any).render(
                  rawData[rowIndex]?.[mergedColumns[columnIndex].key as any],
                  rawData[rowIndex],
                )}
              </div>
            )
          }

          return (
            <div
              {...cellProps}
              className={classNames(
                'virtual-table-cell',
                { 'bordered-cell': props.bordered },
                {
                  'virtual-table-cell-last': columnIndex === mergedColumns.length - 1,
                },
                cellProps.className,
              )}
              style={{
                lineHeight: `${rowHeight - 32}px`,
                ...style,
                ...cellProps.style,
              }}
            >
              {(rawData[rowIndex] as any)[(mergedColumns as any)[columnIndex].key]}
            </div>
          )
        }}
      </Grid>
    )
  }

  return (
    <ResizeObserver
      onResize={({ width }) => {
        setTableWidth(width)
      }}
    >
      <div>
        <Table
          {...props}
          className="virtual-table"
          columns={mergedColumns}
          pagination={false}
          // @ts-ignore
          components={{ body: renderVirtualList }}
          bordered={false}
        />
      </div>
    </ResizeObserver>
  )
}

export default VirtualTable
