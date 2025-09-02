import React, { useEffect, useState } from "react";
import axios from "axios";

// This is the single-file component that contains all the logic and UI
const App = () => {
  // Base URL for the backend API
  const API = "http://localhost:5000/api/customers";

  // State variables for customers data, form inputs, and edit mode
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Use a single useEffect to fetch customers on component mount
  useEffect(() => {
    fetchCustomers();
  }, []);

  // Function to fetch customers from the backend
  const fetchCustomers = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get(API);
      setCustomers(res.data);
    } catch (err) {
      console.error("Error fetching customers:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Function to handle form submission (Add or Update)
  const handleSubmit = async () => {
    try {
      if (editingId) {
        // Update customer
        await axios.put(`${API}/${editingId}`, form);
        setEditingId(null);
      } else {
        // Add new customer
        await axios.post(API, form);
      }
      setForm({ name: "", phone: "", address: "", city: "", pincode: "" });
      fetchCustomers();
    } catch (err) {
      console.error("Error adding/updating customer:", err);
    }
  };

  // Function to handle customer deletion
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      fetchCustomers();
    } catch (err) {
      console.error("Error deleting customer:", err);
    }
  };

  // Function to handle editing a customer (prefills the form)
  const handleEdit = (customer) => {
    setForm({
      name: customer.name,
      phone: customer.phone,
      address: customer.address,
      city: customer.city,
      pincode: customer.pincode,
    });
    setEditingId(customer.id);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 font-sans text-gray-800">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6 md:p-10 space-y-8">
        <h1 className="text-3xl font-bold text-center text-indigo-600">Customer Management</h1>

        {/* Customer Form Section */}
        <div className="p-6 bg-gray-50 rounded-lg shadow-inner">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone"
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Address"
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="City"
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              name="pincode"
              value={form.pincode}
              onChange={handleChange}
              placeholder="Pincode"
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={handleSubmit}
              className="w-full md:col-span-1 lg:col-span-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-200"
            >
              {editingId ? "Update Customer" : "Add Customer"}
            </button>
          </div>
        </div>

        {/* Customer List Section */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-center text-gray-700">Customer List</h2>
          {isLoading ? (
            <div className="text-center py-10 text-gray-500">
              <p>Loading customers...</p>
            </div>
          ) : customers.length === 0 ? (
            <p className="text-center text-gray-500">No customers found.</p>
          ) : (
            <div className="overflow-x-auto rounded-lg shadow-lg">
              <table className="min-w-full bg-white border-collapse">
                <thead>
                  <tr className="bg-gray-200 text-left text-gray-600 uppercase text-sm leading-normal">
                    <th className="py-3 px-6 border-b border-gray-300">Name</th>
                    <th className="py-3 px-6 border-b border-gray-300">Phone</th>
                    <th className="py-3 px-6 border-b border-gray-300 hidden md:table-cell">Address</th>
                    <th className="py-3 px-6 border-b border-gray-300 hidden md:table-cell">City</th>
                    <th className="py-3 px-6 border-b border-gray-300 hidden md:table-cell">Pincode</th>
                    <th className="py-3 px-6 border-b border-gray-300 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600 text-sm font-light">
                  {customers.map((c) => (
                    <tr key={c.id} className="border-b border-gray-200 hover:bg-gray-100">
                      <td className="py-3 px-6">{c.name}</td>
                      <td className="py-3 px-6">{c.phone}</td>
                      <td className="py-3 px-6 hidden md:table-cell">{c.address}</td>
                      <td className="py-3 px-6 hidden md:table-cell">{c.city}</td>
                      <td className="py-3 px-6 hidden md:table-cell">{c.pincode}</td>
                      <td className="py-3 px-6 text-center">
                        <div className="flex item-center justify-center space-x-2">
                          <button
                            onClick={() => handleEdit(c)}
                            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-1 px-3 rounded-md transition-colors duration-200 text-xs"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(c.id)}
                            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-1 px-3 rounded-md transition-colors duration-200 text-xs"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
