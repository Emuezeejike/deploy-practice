import { useContext } from "react";
import UserContext from "../context/UserContext";
import useCounter from "../hooks/useCounter";
import useToggle from "../hooks/useToggle";
import useFetch from "../hooks/useFetch";

const Dashboard = () => {
  const user = useContext(UserContext);
  const {
    count, 
    increase, 
    decrease, 
    reset
  } = useCounter()

  const [showPassword, togglePassword] = useToggle(false)

  const {data, loading, error} = useFetch("https://jsonplaceholder.typicode.com/users");

  if (loading) {
    return <h2>Loading Users....</h2>
  }

  if (error) {
    return <p>Error : {error}</p>
  }

  return (
    <div>
        <h2>User name: {user.name}</h2>
        <p>email: {user.email}</p>
        <p>age: {user.age}</p>

        <h1>Counter: {count}</h1>
        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>decrease</button>
        <button onClick={reset}>Reset</button>

        <input type={showPassword ? "text" : "password"} placeholder="Enter Password" />
        <button onClick={togglePassword}>{showPassword ? "Hide Password" : "show password"}</button>

        <h1>Users</h1>
        {data.map((user) => (
          <div key={user.id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
          </div>
        ))}

    </div>
  )
}

export default Dashboard