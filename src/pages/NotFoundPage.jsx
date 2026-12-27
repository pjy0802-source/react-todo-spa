import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'

function NotFoundPage() {
  return (
    <main className="app">
      <PageHeader
        title="페이지를 찾을 수 없어요."
        description="주소를 확인하거나 홈으로 돌아가세요."
      />

      <Link to="/">홈으로 돌아가기</Link>
    </main>
  )
}

export default NotFoundPage