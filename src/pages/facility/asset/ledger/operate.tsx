import { useParams } from 'react-router-dom'
import CreateAssetLedger from './create'
import EditAssetLedger from './edit'
import AssetLedgerDetail from './detail'

export default function () {
  const { operate } = useParams<{ operate: string }>()

  if (`${operate}` === '1') {
    return <CreateAssetLedger />
  }
  if (`${operate}` === '2') {
    return <EditAssetLedger />
  }
  return <AssetLedgerDetail />
}
