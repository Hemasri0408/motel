import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [section, setSection] = useState("");
  const [orders, setOrders] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [loggedIn, setLoggedIn] = useState(false);

  // --- Load data ---
  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const savedEmployees = JSON.parse(localStorage.getItem("employees")) || [];
    const savedInventory = JSON.parse(localStorage.getItem("inventory")) || [];
    setOrders(savedOrders);
    setEmployees(savedEmployees);
    setInventory(savedInventory);
  }, []);

  // --- Save data ---
  useEffect(() => localStorage.setItem("orders", JSON.stringify(orders)), [orders]);
  useEffect(() => localStorage.setItem("employees", JSON.stringify(employees)), [employees]);
  useEffect(() => localStorage.setItem("inventory", JSON.stringify(inventory)), [inventory]);

  // --- Section Handling ---
  const showSection = (name) => {
    if (name === "employeeLogin" && loggedIn) {
      alert("You are already logged in.");
      return;
    }
    setSection(name);
  };

  // --- Order Management ---
  const addOrder = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.customerName.value.trim();
    const phone = form.phoneNumber.value.trim();
    const item = form.orderItem.value;
    const quantity = parseInt(form.orderQuantity.value);
    const payment = form.paymentMethod.value;

    if (!/^\d{10}$/.test(phone) || !name || !item || quantity < 1 || !payment) {
      alert("Please enter valid order details.");
      return;
    }

    const [itemName, priceStr] = item.split(" - ₹");
    const total = parseInt(priceStr) * quantity;

    const newOrder = {
      id: Date.now(),
      name,
      phone,
      item: itemName,
      quantity,
      payment,
      date: new Date().toLocaleString(),
      total: `₹${total}`,
    };

    setOrders([...orders, newOrder]);
    alert("Order placed successfully!");
    form.reset();
  };

  const deleteOrder = (id) => setOrders(orders.filter((o) => o.id !== id));

  // --- Employee Login ---
  const handleLogin = (e) => {
    e.preventDefault();
    const id = e.target.employeeId.value.trim();
    const pass = e.target.employeePassword.value;
    if (id === "BATCH13" && pass === "1317") {
      alert("Login successful!");
      setLoggedIn(true);
      setSection("employeeDashboard");
      setTimeout(() => {
        setLoggedIn(false);
        alert("Session expired.");
        setSection("employeeLogin");
      }, 30 * 60 * 1000);
    } else {
      alert("Invalid ID or password.");
    }
  };

  const logout = () => {
    setLoggedIn(false);
    alert("You have been logged out.");
    setSection("employeeLogin");
  };

  // --- Employee Details ---
  const saveEmployee = (e) => {
    e.preventDefault();
    const form = e.target;
    const id = form.employeeId.value.trim();
    const name = form.employeeName.value.trim();
    const email = form.employeeEmail.value.trim();
    const phone = form.employeePhone.value.trim();
    const address = form.employeeAddress.value.trim();

    if (!id || !name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^\d{10}$/.test(phone)) {
      alert("Invalid employee details.");
      return;
    }

    if (employees.some((emp) => emp.employeeId === id)) {
      alert("Employee ID already exists!");
      return;
    }

    const newEmp = { employeeId: id, employeeName: name, employeeEmail: email, employeePhone: phone, employeeAddress: address };
    setEmployees([...employees, newEmp]);
    form.reset();
  };

  const deleteEmployee = (id) => {
    if (window.confirm("Delete employee?")) {
      setEmployees(employees.filter((e) => e.employeeId !== id));
    }
  };

  // --- Inventory ---
  const updateInventory = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.itemName.value.trim();
    const qty = parseInt(form.quantity.value);
    const price = parseFloat(form.price.value);

    if (!name || qty < 0 || price < 0) {
      alert("Invalid inventory data.");
      return;
    }

    const existing = inventory.find((i) => i.name === name);
    if (existing) {
      existing.quantity += qty;
      existing.price = price;
      setInventory([...inventory]);
    } else {
      setInventory([...inventory, { name, quantity: qty, price }]);
    }
    form.reset();
  };

  const deleteItem = (name) => setInventory(inventory.filter((i) => i.name !== name));

  // --- UI ---
  return (
    <div className="container">
      <h1>Restaurant Management System</h1>

      <div className="menu-buttons">
        <button onClick={() => showSection("placeOrder")}>Place Order</button>
        <button onClick={() => showSection("viewOrders")}>View Orders</button>
        <button onClick={() => showSection("employeeLogin")}>Employee Login</button>
        <button onClick={() => showSection("inventoryManagement")}>Update Inventory</button>
        {loggedIn && <button onClick={logout}>Logout</button>}
      </div>

      {/* --- Place Order --- */}
      {section === "placeOrder" && (
        <form onSubmit={addOrder}>
          <h2>Place Order</h2>
          <input name="customerName" placeholder="Customer Name" required />
          <input name="phoneNumber" placeholder="Phone Number" required />
          <select name="orderItem" required>
            <option value="">Select Item</option>
            <option value="Chicken Biryani - ₹300">Chicken Biryani - ₹300</option>
            <option value="Mutton Biryani - ₹350">Mutton Biryani - ₹350</option>
            <option value="Veg Noodles - ₹200">Veg Noodles - ₹200</option>
            <option value="Mutton Dum Biryani - ₹400">Mutton Dum Biryani - ₹400</option>
                <option value="Family Pack Biryani - ₹800">Family Pack Biryani - ₹800</option>
                <option value="Chicken Noodles - ₹250">Chicken Noodles - ₹250</option>
                <option value="Veg Noodles - ₹200">Veg Noodles - ₹200</option>
                <option value="Veg Manchurian - ₹250">Veg Manchurian - ₹250</option>
                <option value="Chicken Manchurian - ₹300">Chicken Manchurian - ₹300</option>
                <option value="Paneer Tikka - ₹300">Paneer Tikka - ₹300</option>
                <option value="Spring Rolls - ₹200">Spring Rolls - ₹200</option>
                <option value="Butter Chicken - ₹350">Butter Chicken - ₹350</option>
                <option value="Paneer Butter Masala - ₹300">Paneer Butter Masala - ₹300</option>
                <option value="Dal Makhani - ₹250">Dal Makhani - ₹250</option>
                <option value="Jeera Rice - ₹150">Jeera Rice - ₹150</option>
                <option value="Pulao - ₹200">Pulao - ₹200</option>
                <option value="Gulab Jamun - ₹150">Gulab Jamun - ₹150</option>
                <option value="Ras Malai - ₹200">Ras Malai - ₹200</option>
                <option value="Masala Chai - ₹50">Masala Chai - ₹50</option>
                <option value="Lassi - ₹100">Lassi - ₹100</option>
                <option value="Samosa - ₹20">Samosa - ₹20</option>
                <option value="Pakora - ₹30">Pakora - ₹30</option>
                <option value="Vegetable Salad - ₹100">Vegetable Salad - ₹100</option>
                <option value="Fruit Salad - ₹150">Fruit Salad - ₹150</option>
                <option value="Chicken Wrap - ₹250">Chicken Wrap - ₹250</option>
                <option value="Veg Wrap - ₹200">Veg Wrap - ₹200</option>
                <option value="Tomato Soup - ₹150">Tomato Soup - ₹150</option>
                <option value="Hot and Sour Soup - ₹200">Hot and Sour Soup - ₹200</option>
                <option value="Veg Thali - ₹300">Veg Thali - ₹300</option>
                <option value="Non-Veg Thali - ₹350">Non-Veg Thali - ₹350</option>
                <option value="Fresh Lime Soda - ₹50">Fresh Lime Soda - ₹50</option>
                <option value="Mango Lassi - ₹150">Mango Lassi - ₹150</option>
          </select>
          <input name="orderQuantity" type="number" placeholder="Quantity" min="1" required />
          <select name="paymentMethod" required>
            <option value="">Payment Method</option>
            <option value="Cash">Cash</option>
            <option value="Card">Card</option>
            <option value="UPI">UPI</option>
          </select>
          <button type="submit">Submit Order</button>
        </form>
      )}

      {/* --- View Orders --- */}
      {section === "viewOrders" && (

        <div>
          <h2>View Orders</h2>
          <ul>
            {orders.map((o) => (
              <li key={o.id}>
                {o.name} ordered {o.item} {o.quantity} — {o.total} ({o.payment})
                <button onClick={() => deleteOrder(o.id)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* --- Employee Login --- */}
      {section === "employeeLogin" && (
        <form onSubmit={handleLogin}>
          <h2>Employee Login</h2>
          <input name="employeeId" placeholder="Employee ID" required />
          <input name="employeePassword" type="password" placeholder="Password" required />
          <button type="submit">Login</button>
        </form>
      )}

      {/* --- Employee Dashboard --- */}
      {section === "employeeDashboard" && (
        <div>
          <h2>Employee Dashboard</h2>
          <form onSubmit={saveEmployee}>
            <h3>Add Employee Details</h3>
            <input name="employeeId" placeholder="Employee ID" required />
            <input name="employeeName" placeholder="Employee Name" required />
            <input name="employeeEmail" placeholder="Employee Email" required />
            <input name="employeePhone" placeholder="Phone Number" required />
            <input name="employeeAddress" placeholder="Address" required />
            <button type="submit">Save</button>
          </form>

          <ul>
            {employees.map((emp) => (
              <li key={emp.employeeId}>
                {emp.employeeName} ({emp.employeeEmail}) - {emp.employeePhone}
                <button onClick={() => deleteEmployee(emp.employeeId)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* --- Inventory --- */}
      {section === "inventoryManagement" && (
        <div>
          <h2>Inventory Management</h2>
          <form onSubmit={updateInventory}>
            <input name="itemName" placeholder="Item Name" required />
            <input name="quantity" type="number" placeholder="Quantity" min="0" required />
            <input name="price" type="number" placeholder="Price" min="0" required />
            <button type="submit">Update</button>
          </form>
          <ul>
            {inventory.map((item) => (
              <li key={item.name}>
                {item.name} — Qty: {item.quantity}, ₹{item.price}
                <button onClick={() => deleteItem(item.name)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
