import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:8081/api/members';

const Members = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL);
      setMembers(response.data);
    } catch (error) {
      console.error('Error fetching members:', error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ DELETE MEMBER
  const deleteMember = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this member?');
    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      setMembers(members.filter(m => m.id !== id));
    } catch (error) {
      console.error('Error deleting member:', error);
      alert('Delete failed ❌');
    }
  };

  // ✅ EDIT MEMBER
  const editMember = (id) => {
    navigate(`/edit-member/${id}`);
  };

  // ✅ Format date
  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString();
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Members</h1>

        <button
          className="btn btn-primary"
          onClick={() => navigate('/add-member')}
        >
          <Plus size={18} />
          Add New Member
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
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Join Date</th>
                  <th>Plan</th>
                  <th>Trainer</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {members.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center' }}>
                      No members available. Add one!
                    </td>
                  </tr>
                ) : (
                  members.map((member) => (
                    <tr key={member.id}>
                      <td>
                        {member.firstName} {member.lastName}
                      </td>

                      <td>{member.email}</td>
                      <td>{member.phone}</td>

                      <td>{formatDate(member.joinDate)}</td>

                      <td>{member.plan?.name || 'N/A'}</td>

                      <td>
                        {member.trainer
                          ? `${member.trainer.firstName} ${member.trainer.lastName}`
                          : 'N/A'}
                      </td>

                      <td>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          
                          <button
                            className="btn-icon"
                            onClick={() => editMember(member.id)}
                          >
                            <Edit2 size={16} />
                          </button>

                          <button
                            className="btn-icon"
                            style={{ color: 'red' }}
                            onClick={() => deleteMember(member.id)}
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

export default Members;
