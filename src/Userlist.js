
import { useState, useEffect } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p style={{ textAlign: 'center' }}>Loading users...</p>;
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🌐 Users from API</h2>
      {users.map((user) => (
        <div key={user.id} style={styles.card}>
          <p style={styles.text}><strong>Username:</strong> {user.username}</p>
          <p style={styles.text}><strong>Email:</strong> {user.email}</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '500px',
    margin: '20px auto',
  },
  heading: {
    color: '#2e7d32',
    textAlign: 'center',
  },
  card: {
    background: '#f1f8f1',
    border: '2px solid #4caf50',
    borderRadius: '10px',
    padding: '15px',
    marginBottom: '12px',
  },
  text: {
    fontSize: '16px',
    margin: '4px 0',
  }
};

export default UserList;