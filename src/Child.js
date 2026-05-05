
function Child(props) {
  return (
    <div style={styles.card}>
      <h2 style={styles.heading}>👤 User Info (from Props)</h2>
      <p style={styles.text}><strong>Name:</strong> {props.name}</p>
      <p style={styles.text}><strong>Age:</strong> {props.age}</p>
    </div>
  );
}

const styles = {
  card: {
    background: '#f0f4ff',
    border: '2px solid #4a90e2',
    borderRadius: '10px',
    padding: '20px',
    margin: '20px auto',
    maxWidth: '400px',
  },
  heading: {
    color: '#4a90e2',
  },
  text: {
    fontSize: '18px',
  }
};

export default Child;