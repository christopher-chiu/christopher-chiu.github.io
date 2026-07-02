import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Resume from './pages/Resume'
import Projects from './pages/Projects'
import DataViz from './pages/DataViz'
import Art from './pages/Art'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="resume" element={<Resume />} />
        <Route path="projects" element={<Projects />} />
        <Route path="dataviz" element={<DataViz />} />
        <Route path="art" element={<Art />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}
