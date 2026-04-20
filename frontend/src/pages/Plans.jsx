import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:8081/api/plans';

const Plans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL);
      setPlans(response.data);
    } catch (error) {
      console.error('Error fetching plans:', error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ DELETE PLAN
  const deletePlan = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this plan?');
    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      setPlans(plans.filter(plan => plan.id !== id));
    } catch (error) {
      console.error('Error deleting plan:', error);
      alert('Delete failed ❌');
    }
  };

  // ✅ EDIT PLAN
  const editPlan = (id) => {
    navigate(`/edit-plan/${id}`);
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Gym Plans</h1>

        <button
          className="btn btn-primary"
          onClick={() => navigate('/add-plan')}
        >
          <Plus size={18} />
          Add New Plan
        </button>
      </div>

      <div className="glass-panel">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            Loading...
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Plan Name</th>
                  <th>Duration (Months)</th>
                  <th>Price ($)</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {plans.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center' }}>
                      No plans available. Add one!
                    </td>
                  </tr>
                ) : (
                  plans.map((plan) => (
                    <tr key={plan.id}>
                      <td style={{ fontWeight: '500' }}>{plan.name}</td>
                      <td>{plan.durationMonths}</td>
                      <td>${plan.price}</td>
                      <td>{plan.description}</td>

                      <td>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          
                          <button
                            className="btn-icon"
                            onClick={() => editPlan(plan.id)}
                          >
                            <Edit2 size={16} />
                          </button>

                          <button
                            className="btn-icon"
                            style={{ color: 'var(--danger)' }}
                            onClick={() => deletePlan(plan.id)}
                          >
                            <Trash2 size={16} />
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>

            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Plans;