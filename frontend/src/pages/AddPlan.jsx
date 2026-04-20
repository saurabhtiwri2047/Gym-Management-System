import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AddPlan.css'; // ✅ HERE (top, not inside return)

const API_URL = 'http://localhost:8081/api/plans';

const AddPlan = () => {
  const navigate = useNavigate();

  const [plan, setPlan] = useState({
    name: '',
    durationMonths: '',
    price: '',
    description: ''
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setPlan({
      ...plan,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...plan,
        durationMonths: Number(plan.durationMonths),
        price: Number(plan.price)
      };

      await axios.post(API_URL, payload);

      alert("Plan Added Successfully! ✅");

      setPlan({
        name: '',
        durationMonths: '',
        price: '',
        description: ''
      });

      navigate('/plans');

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  // ✅ JSX RETURN (no import here)
  return (
    <div className="form-page">

      <div className="form-card">
        <h2>Add New Plan</h2>
        <p className="subtitle">Create a new gym membership plan</p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Plan Name</label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Gold Plan"
              value={plan.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Duration (Months)</label>
              <input
                type="number"
                name="durationMonths"
                placeholder="e.g. 6"
                value={plan.durationMonths}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Price ($)</label>
              <input
                type="number"
                name="price"
                placeholder="e.g. 199"
                value={plan.price}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Enter plan details..."
              value={plan.description}
              onChange={handleChange}
            />
          </div>

          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? "Saving..." : "Save Plan"}
          </button>

        </form>
      </div>

    </div>
  );
};

export default AddPlan;