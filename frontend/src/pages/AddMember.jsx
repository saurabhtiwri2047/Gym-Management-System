import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AddPlan.css';

const API_BASE = 'http://localhost:8081/api';

const AddMember = () => {
  const navigate = useNavigate();

  const [member, setMember] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    joinDate: '',
    planId: '',
    trainerId: ''
  });

  const [plans, setPlans] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setFetching(true);
    try {
      const [plansRes, trainersRes] = await Promise.all([
        axios.get(`${API_BASE}/plans`),
        axios.get(`${API_BASE}/trainers`)
      ]);

      setPlans(plansRes.data);
      setTrainers(trainersRes.data);

    } catch (error) {
      console.error(error);
      alert("Failed to load plans or trainers ❌");
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (e) => {
    setMember({
      ...member,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        firstName: member.firstName,
        lastName: member.lastName,
        email: member.email,
        phone: member.phone,
        joinDate: member.joinDate,
        plan: member.planId ? { id: Number(member.planId) } : null,
        trainer: member.trainerId ? { id: Number(member.trainerId) } : null
      };

      await axios.post(`${API_BASE}/members`, payload);

      alert('Member Added Successfully ✅');
      navigate('/members');

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Error adding member ❌');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">

      <div className="form-card">
        <h2>Add Member</h2>
        <p className="subtitle">Register a new gym member</p>

        {fetching ? (
          <p>Loading plans & trainers...</p>
        ) : (
          <form onSubmit={handleSubmit}>

            {/* NAME */}
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input
                  name="firstName"
                  placeholder="John"
                  value={member.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Last Name</label>
                <input
                  name="lastName"
                  placeholder="Doe"
                  value={member.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* CONTACT */}
            <div className="form-row">
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="member@mail.com"
                  value={member.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="9876543210"
                  value={member.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* DATE */}
            <div className="form-group">
              <label>Join Date</label>
              <input
                type="date"
                name="joinDate"
                value={member.joinDate}
                onChange={handleChange}
                required
              />
            </div>

            {/* PLAN + TRAINER */}
            <div className="form-row">
              <div className="form-group">
                <label>Select Plan</label>
                <select
                  name="planId"
                  value={member.planId}
                  onChange={handleChange}
                >
                  <option value="">Select Plan</option>
                  {plans.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Select Trainer</label>
                <select
                  name="trainerId"
                  value={member.trainerId}
                  onChange={handleChange}
                >
                  <option value="">Select Trainer</option>
                  {trainers.map(t => (
                    <option key={t.id} value={t.id}>
                      {t.firstName} {t.lastName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* BUTTON */}
            <button type="submit" disabled={loading} className="submit-btn">
              {loading ? "Saving..." : "Save Member"}
            </button>

          </form>
        )}
      </div>

    </div>
  );
};

export default AddMember;