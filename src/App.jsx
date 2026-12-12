import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import ContentRoute from './pages/ContentRoute'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="*" element={<ContentRoute />} />
      </Route>
    </Routes>
  )
}
