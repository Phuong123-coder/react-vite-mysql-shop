import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  return (
    <nav
      style={{
        padding: "15px 40px",
        borderBottom: "1px solid #ddd",
      }}
    >
      <h2>🛒 Shop Basic</h2>
      <div style={{ marginTop: 10 }}>
        <Link to="/" style={{ marginRight: 20 }}>
          Trang chủ
        </Link>
        <Link to="/cart">Giỏ hàng</Link>
      </div>
    </nav>
  );
};

export default Navbar;