import { Table } from 'antd'
import { columns } from './const'

const ChargeList: React.FC = () => {
  return (
    <Table
      columns={columns}
      dataSource={[]}
      pagination={false}
      summary={(pageData) => {
        console.log(pageData)
        if (pageData.length === 0) {
          return null
        }
        return (
          <Table.Summary.Row>
            <Table.Summary.Cell index={0}>合计</Table.Summary.Cell>
            <Table.Summary.Cell index={1} />
            <Table.Summary.Cell index={2}>2</Table.Summary.Cell>
            <Table.Summary.Cell index={3}>3</Table.Summary.Cell>
            <Table.Summary.Cell index={4}>4</Table.Summary.Cell>
          </Table.Summary.Row>
        )
      }}
    />
  )
}
export default ChargeList
