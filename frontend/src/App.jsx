import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Plans from './pages/Plans';
import Trainers from './pages/Trainers';
import Members from './pages/Members';
import AddPlan from './pages/AddPlan';
import AddMember from './pages/AddMember';
import AddTrainer from './pages/AddTrainer'; // ✅ ADD HERE

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="plans" element={<Plans />} />
          <Route path="trainers" element={<Trainers />} />
          <Route path="members" element={<Members />} />

          {/* ✅ ALL ROUTES HERE */}
          <Route path="add-plan" element={<AddPlan />} />
          <Route path="add-member" element={<AddMember />} />
          <Route path="add-trainer" element={<AddTrainer />} />

        </Route>
      </Routes>
    </Router>
  );
}

export default App;
