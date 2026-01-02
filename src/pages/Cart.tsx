interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface CartProps {
  cart: CartItem[];
}

const Cart: React.FC<CartProps> = ({ cart }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    alert("Thanh toán thành công");
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Giỏ hàng của bạn</h2>

      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 10,
          }}
        >
          <span>{item.name}</span>
          <span>{(item.price * item.quantity).toLocaleString()} đ</span>
        </div>
      ))}

      <hr />

      <h3 style={{ color: "red" }}>
        Tổng thanh toán: {total.toLocaleString()} đ
      </h3>

      <button
        onClick={handleCheckout}
        style={{
          marginTop: 20,
          padding: "10px 20px",
          background: "green",
          color: "white",
          border: "none",
        }}
      >
        Thanh toán ngay
      </button>
    </div>
  );
};

export default Cart;