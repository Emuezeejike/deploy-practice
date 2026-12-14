import { useContext } from "react";
import UserContext from "../context/UserContext";
import useCounter from "../hooks/useCounter";
import useFetch from "../hooks/useFetch";

const NavBar = () => {
  const user = useContext(UserContext);
  const {count, increase, decrease, reset} = useCounter();
  const {data, loading, error} = useFetch("https://jsonplaceholder.typicode.com/comments");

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
        <h1>Comments</h1>
        {data.map((user) => (
          <div key={user.id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>{user.body}</p>
          </div>
        ))}
    </div>
  )
}

export default NavBar