import { NavLink } from 'react-router-dom';
import { Dumbbell, Users, UserCircle, LayoutDashboard } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="logo">
        <Dumbbell size={32} color="var(--primary)" />
        Gym<span>Manager</span>
      </div>
      
      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>
        <NavLink to="/members" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Users size={20} />
          Members
        </NavLink>
        <NavLink to="/trainers" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <UserCircle size={20} />
          Trainers
        </NavLink>
        <NavLink to="/plans" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Dumbbell size={20} />
          Plans
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
