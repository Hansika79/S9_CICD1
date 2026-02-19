import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data) =>
        setProducts(data.users.filter((p) => p.age >= 18))
      )
      .catch((err) => console.error(err));
  }, []);

  return (
    <table border="2">
      <thead>
        <tr>
          <th>ID</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>age</th>
          <th>Gender</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Image</th>
          <th>city</th>
          <th>Address</th>
          
        </tr>
      </thead>

      <tbody>
        {products.map((prod) => (
          <tr key={prod.id}>
            <td>{prod.id}</td>
            <td>{prod.firstName}</td>
            <td>{prod.lastName}</td>
           <td>{prod.age}</td>
            <td>{prod.gender}</td>
            <td>{prod.email}</td>
            <td>{prod.phone}</td>
            <td>{prod.address.city}</td>
              <td>{prod.address.address}</td>
      
            <td>
              <img src={prod.image} alt={prod.firstName} width="50" />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default App;
