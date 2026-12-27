import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'

function HomePage() {
  return (
    <main className="app">
      <PageHeader
        title="나의 할 일 관리"
        description="오늘의 할 일을 기록하고 완료해보세요."
      />

      <Link to="/todos">할 일 목록으로 이동</Link>
    </main>
  )
}

export default HomePage