import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />} />
      <Route path="/courses/:id" element={<Layout />} />
    </Routes>
  );
}
