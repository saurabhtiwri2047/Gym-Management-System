import { useEffect, useState } from 'react';
import axios from 'axios';
import { Users, UserCircle, Dumbbell, Activity } from 'lucide-react';
import './Dashboard.css'; // ✅ important

const Dashboard = () => {
  const [stats, setStats] = useState({
    members: 0,
    trainers: 0,
    plans: 0
  });

  const [recentMembers, setRecentMembers] = useState([]);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [membersRes, trainersRes, plansRes] = await Promise.all([
        axios.get('http://localhost:8081/api/members'),
        axios.get('http://localhost:8081/api/trainers'),
        axios.get('http://localhost:8081/api/plans')
      ]);

      // ✅ set counts
      setStats({
        members: membersRes.data.length,
        trainers: trainersRes.data.length,
        plans: plansRes.data.length
      });

      // ✅ sort latest members
      const sorted = membersRes.data.sort(
        (a, b) => new Date(b.joinDate || 0) - new Date(a.joinDate || 0)
      );

      setRecentMembers(sorted.slice(0, 5));

    } catch (error) {
      console.error('Dashboard error:', error);
    }
  };

  return (
    <div className="dashboard">

      <h1 className="page-title">Dashboard Overview</h1>

      {/* 🔥 STATS CARDS */}
      <div className="stats-grid">

        <div className="dash-card">
          <div className="icon blue"><Users size={28} /></div>
          <div>
            <div className="label">Total Members</div>
            <div className="value">{stats.members}</div>
          </div>
        </div>

        <div className="dash-card">
          <div className="icon green"><UserCircle size={28} /></div>
          <div>
            <div className="label">Active Trainers</div>
            <div className="value">{stats.trainers}</div>
          </div>
        </div>

        <div className="dash-card">
          <div className="icon red"><Dumbbell size={28} /></div>
          <div>
            <div className="label">Active Plans</div>
            <div className="value">{stats.plans}</div>
          </div>
        </div>

        <div className="dash-card">
          <div className="icon yellow"><Activity size={28} /></div>
          <div>
            <div className="label">Today's Check-ins</div>
            <div className="value">0</div>
          </div>
        </div>

      </div>

      {/* 🔥 RECENT MEMBERS */}
      <div className="glass-panel recent-box">
        <h2>Recent Registrations</h2>

        {recentMembers.length === 0 ? (
          <p>No recent members</p>
        ) : (
          <div className="recent-list">
            {recentMembers.map((m) => (
              <div className="recent-card" key={m.id}>

                <div className="avatar">
                  {m.firstName?.charAt(0)}
                </div>

                <div className="member-info">
                  <div className="name">
                    {m.firstName} {m.lastName}
                  </div>
                  <div className="plan">
                    {m.plan?.name || 'No Plan'}
                  </div>
                </div>

                <div className="date">
                  {new Date(m.joinDate).toLocaleDateString()}
                </div>

              </div>
            ))}
          </div>
        )}

      </div>

    </div>
  );
};

export default Dashboard;