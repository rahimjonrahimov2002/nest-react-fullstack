import UserList from "./UserList";  
import UserForm from "./UserForm";    

function App() {
  return (
    <div style={{ padding: '20px '}}>
      <h1>User Directory</h1>  
      <UserForm />
      <UserList />
       </div>
  );
}
 
export default App;
