import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:8081/api/trainers';

const Trainers = () => {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTrainers();
  }, []);

  const fetchTrainers = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL);
      setTrainers(response.data);
    } catch (error) {
      console.error('Error fetching trainers:', error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ DELETE FUNCTION (IMPORTANT)
  const deleteTrainer = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this trainer?');

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      setTrainers(trainers.filter(t => t.id !== id));
    } catch (error) {
      console.error('Error deleting trainer:', error);
      alert('Delete failed ❌');
    }
  };

  // (optional) EDIT navigation
  const editTrainer = (id) => {
    navigate(`/edit-trainer/${id}`);
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Trainers</h1>

        <button
          className="btn btn-primary"
          onClick={() => navigate('/add-trainer')}
        >
          <Plus size={18} />
          Add New Trainer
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
                  <th>Name</th>
                  <th>Specialization</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {trainers.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center' }}>
                      No trainers available. Add one!
                    </td>
                  </tr>
                ) : (
                  trainers.map((trainer) => (
                    <tr key={trainer.id}>
                      <td>{trainer.firstName} {trainer.lastName}</td>
                      <td>{trainer.specialization}</td>
                      <td>{trainer.email}</td>
                      <td>{trainer.phone}</td>

                      <td>
                        <button
                          className="btn-icon"
                          onClick={() => editTrainer(trainer.id)}
                        >
                          <Edit2 size={16} />
                        </button>

                        <button
                          className="btn-icon"
                          style={{ color: 'red' }}
                          onClick={() => deleteTrainer(trainer.id)}
                        >
                          <Trash2 size={16} />
                        </button>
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

export default Trainers;
