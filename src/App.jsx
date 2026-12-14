import UserContext from "./context/UserContext";
import NavBar from "./component/NavBar";
import Dashboard from "./component/Dashboard";

function App() {
  
  
  const user = {
    name: "John Doe",
    email: "john.doe@example.com",
    age: 30
  };

  return (
    <>
      <UserContext.Provider value={user}>
        <NavBar />
        <Dashboard />
      </UserContext.Provider>
    </>
  )
}

export default App
