import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";
import { useOrders } from "../context/OrderContext";
import { Link, useNavigate } from "react-router-dom";
import "../styles/UserProfile.css";

const UserProfile = () => {
  const { user, updateUser, logout } = useUser();
  const { cartItems } = useCart();
  const { orders } = useOrders();
  const [activeTab, setActiveTab] = useState("orders");
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      setEditData(user);
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    alert("Logged out successfully!");
    navigate("/Signin");
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    updateUser(editData);
    setIsEditing(false);
    alert("Profile updated!");
  };

  if (!user) {
    return (
      <div className="profile-wrapper">
        <p>Please sign in to view your profile.</p>
        <Link to={'/signin'}>Signin</Link>
      </div>
    );
  }

  // Filter orders for current user
  const userOrders = orders.filter((order) => order.orderedBy === user.id);
  return (
    <div className="profile-wrapper">
      {/* USER INFO */}
      <div className="user-info">
        <img src="/assets/user-image.png" alt="User Avatar" className="user-avatar" />
        <div className="user-details">
          <h2>{user.fullname || user.username}</h2>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>DOB:</strong> {user.dob || "N/A"}</p>
          <p><strong>Gender:</strong> {user.gender || "N/A"}</p>
          <p><strong>Address:</strong> {user.address || "N/A"}</p>
          <button className="edit-btn" onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? "Cancel" : "Edit Profile"}
          </button>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {/* EDIT PROFILE FORM */}
      {isEditing && (
        <form className="edit-form" onSubmit={handleEditSubmit}>
          <label>
            Full Name:
            <input type="text" name="fullname" value={editData.fullname || ""} onChange={handleEditChange} />
          </label>
          <label>
            Phone:
            <input type="tel" name="phone" value={editData.phone || ""} onChange={handleEditChange} />
          </label>
          <label>
            Date of Birth:
            <input type="date" name="dob" value={editData.dob || ""} onChange={handleEditChange} />
          </label>
          <label>
            Gender:
            <select name="gender" value={editData.gender || ""} onChange={handleEditChange}>
              <option value="">Select Gender</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
            </select>
          </label>
          <label>
            Address:
            <input type="text" name="address" value={editData.address || ""} onChange={handleEditChange} />
          </label>
          <button type="submit" className="save-btn">Save Changes</button>
        </form>
      )}

      {/* TABS */}
      <div className="tab-buttons">
        <button className={activeTab === "orders" ? "active" : ""} onClick={() => setActiveTab("orders")}>
          Orders
        </button>
        <button className={activeTab === "cart" ? "active" : ""} onClick={() => setActiveTab("cart")}>
          Cart
        </button>
      </div>

      {/* TAB CONTENT */}
      <div className="tab-content">
        {/* ORDERS TAB */}
        {activeTab === "orders" && (
          <div className="orders-section">
            {userOrders.length === 0 ? (
              <p>You have no recent orders.</p>
            ) : (
              <ul className="orders-list">
                {userOrders.map((order, idx) => (
                  <li key={idx} className="order-item">
                    <p><strong>Order #{order.id}</strong></p>
                    <ul className="item-list">
                      {order.items.map((item, i) => (
                        <li key={i} className="item-card">
                          <img src={item.image} alt={item.product} className="item-image" />
                          <div className="item-details">
                            <p><strong>{item.product}</strong> <b>{item.name}</b></p>
                            <p>Qty: {item.quantity}</p>
                            <p>Price: ${parseFloat(item.price).toFixed(2)}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <p><em>Total Items: {order.items.reduce((sum, item) => sum + item.quantity, 0)}</em></p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* CART TAB */}
        {activeTab === "cart" && (
          <div className="cart-section">
            {cartItems.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              <>
                
                <ul className="cart-list">
                  {cartItems.map((item, idx) => (
                    <li key={idx} className="item-card">
                      <img src={item.image} alt={item.product} className="item-image" />
                      <div className="item-details">
                        <p><strong>{item.product}</strong> ({item.company} - {item.model})</p>
                        <p>Qty: {item.quantity}</p>
                        <p>Price: ${parseFloat(item.price).toFixed(2)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
