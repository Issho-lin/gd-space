import {
  BarChartOutlined,
  DownloadOutlined,
  LineChartOutlined,
  ReloadOutlined,
} from '@ant-design/icons'
import { Space } from 'antd'

interface IP {
  onClick: (name: string) => void
}

const Tool: React.FC<IP> = ({ onClick }) => {
  return (
    <Space style={{ position: 'absolute', top: '0', right: '10px', zIndex: 2 }}>
      <BarChartOutlined
        title="柱状图"
        onClick={() => onClick('bar')}
        style={{ fontSize: 20, cursor: 'pointer' }}
      />
      <LineChartOutlined
        title="曲线图"
        onClick={() => onClick('line')}
        style={{ fontSize: 20, cursor: 'pointer' }}
      />
      <ReloadOutlined
        title="刷新"
        onClick={() => onClick('refresh')}
        style={{ fontSize: 18, cursor: 'pointer' }}
      />
      <DownloadOutlined
        title="下载"
        onClick={() => onClick('download')}
        style={{ fontSize: 20, cursor: 'pointer' }}
      />
    </Space>
  )
}
export default Tool
