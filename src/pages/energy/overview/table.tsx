/*
 * @Author: linqibin
 * @Date: 2024-06-14 10:14:14
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-19 11:42:43
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { SubTitle, Table } from '@components'
import { Row, Space } from 'antd'
import { Link } from 'react-router-dom'
import cx from 'classnames'
import styles from './table.module.less'
import type { ColumnsType, TableProps } from 'antd/es/table'
import { exportExcelForTable } from '@/utils/file'

interface IProps {
  title: string
  moreLink?: string
  columns: ColumnsType<any>
  dataSource: any[]
  scroll?: TableProps<any>['scroll']
  loading?: boolean
}

const DataTable: React.FC<IProps> = ({ title, moreLink, columns, dataSource, scroll, loading }) => {
  const onExport = () => {
    exportExcelForTable(
      [
        {
          columns: columns as any,
          dataSource,
          sheetName: title,
        },
      ],
      title,
    )
  }
  return (
    <>
      <Row justify="space-between" style={{ width: '100%', marginTop: 40, marginBottom: 20 }}>
        <Space>
          <SubTitle style={{ marginRight: 10 }}>{title}</SubTitle>
          {!!moreLink && <Link to={moreLink}>{'查看更多>>'}</Link>}
        </Space>
        <a
          className={cx(styles.export, { [styles.disabled]: !dataSource.length })}
          onClick={onExport}
        >
          导出
        </a>
      </Row>
      <Table
        columns={columns}
        dataSource={dataSource}
        scroll={scroll}
        pagination={false}
        loading={loading}
      />
    </>
  )
}
export default DataTable
