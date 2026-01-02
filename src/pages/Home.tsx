import ProductCard from "../components/ProductCard";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface HomeProps {
  addToCart: (product: Product) => void;
}

const products: Product[] = [
  {
    id: 1,
    name: "Áo thun",
    price: 150000,
    image:
      "https://bizweb.dktcdn.net/100/415/697/products/web-2000-x-2500-px-78-2139b19a-8baa-4ea7-9b4f-53d150e96a6c.png?v=1766128961247",
  },
  {
    id: 2,
    name: "Quần jean",
    price: 350000,
    image:
      "https://cdn0199.cdn4s.com/media/264233050_1076654613166040_8421224920705284421_n.jpg",
  },
  {
    id: 3,
    name: "Giày",
    price: 500000,
    image:
      "https://img2.dilyno.com/pta55kQnoPvo09cFz--T4ckdxzcf23AxJyj5iU4cdrQ/rs:fill:1200:1200:0/aHR0cHM6Ly9zMy1kaWx5LXdlYi5kaWx5bm8uY29tL3dlYmVjb20vMjAyNC8xMi9mMTk2ZDRiZTZiNjc5NjU0MGYxNjZkZTg2ZDg1N2U0Ni5wbmc.jpg",
  },
];

const Home: React.FC<HomeProps> = ({ addToCart }) => {
  return (
    <div style={{ padding: 40 }}>
      <h2>Cửa Hàng Quần Áo</h2>
      <p>Khám phá những sản phẩm mới nhất với giá ưu đãi</p>

      <div style={{ display: "flex", gap: 20, marginTop: 30 }}>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
};

export default Home;