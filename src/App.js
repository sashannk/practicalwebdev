import Child from './Child';
import UserList from './Userlist';


function App() {
  const name = "Sashank";
  const age = 19;

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '30px' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>React Practical Assignment</h1>

      <hr />
      <h2 style={{ textAlign: 'center' }}>Task 1: Props (Parent → Child)</h2>
      <Child name={name} age={age} />

      <hr />
      <h2 style={{ textAlign: 'center' }}>Task 2: Fetching Data from API</h2>
      <UserList />
    </div>
  );
}

export default App;