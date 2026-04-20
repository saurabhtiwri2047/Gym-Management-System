import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AddPlan.css'; // ✅ reuse same styling

const API_URL = 'http://localhost:8081/api/trainers';

const AddTrainer = () => {
  const navigate = useNavigate();

  const [trainer, setTrainer] = useState({
    firstName: '',
    lastName: '',
    specialization: '',
    email: '',
    phone: ''
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setTrainer({
      ...trainer,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(API_URL, trainer);

      alert('Trainer Added Successfully ✅');

      setTrainer({
        firstName: '',
        lastName: '',
        specialization: '',
        email: '',
        phone: ''
      });

      navigate('/trainers');

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Error adding trainer ❌');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">

      <div className="form-card">
        <h2>Add Trainer</h2>
        <p className="subtitle">Create a new trainer profile</p>

        <form onSubmit={handleSubmit}>

          {/* 🔥 NAME ROW */}
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              <input
                name="firstName"
                placeholder="e.g. John"
                value={trainer.firstName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Last Name</label>
              <input
                name="lastName"
                placeholder="e.g. Doe"
                value={trainer.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* 🔥 SPECIALIZATION */}
          <div className="form-group">
            <label>Specialization</label>
            <input
              name="specialization"
              placeholder="e.g. Strength Training"
              value={trainer.specialization}
              onChange={handleChange}
              required
            />
          </div>

          {/* 🔥 CONTACT ROW */}
          <div className="form-row">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="trainer@mail.com"
                value={trainer.email}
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
                value={trainer.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* 🔥 BUTTON */}
          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? 'Saving...' : 'Save Trainer'}
          </button>

        </form>
      </div>

    </div>
  );
};

export default AddTrainer;