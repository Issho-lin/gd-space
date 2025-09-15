import { useEffect, useState } from 'react'
import { Image, Space } from 'antd'
interface IProps {
  info: string
  imagePath: string
}
const RectifyInfo: React.FC<IProps> = ({ info, imagePath }) => {
  const [infoArr, setInfoArr] = useState<{ info: string; pics: string[] }[]>([])
  useEffect(() => {
    if (!info) return
    setInfoArr(JSON.parse(info))
  }, [info])
  return (
    <>
      {infoArr.map((item, idx) => (
        // eslint-disable-next-line react/no-array-index-key
        <Space direction="vertical" key={idx + item.info}>
          {item?.info && <p>描述：{item.info}</p>}
          {item?.pics && (
            <Space wrap={true}>
              {item.pics.map((p) => (
                <div key={p} style={{ margin: '10px' }}>
                  <Image width={100} height={100} src={imagePath + p} />
                </div>
              ))}
            </Space>
          )}
        </Space>
      ))}
    </>
  )
}
export default RectifyInfo
