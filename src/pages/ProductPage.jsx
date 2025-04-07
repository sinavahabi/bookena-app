import { useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import Product from "../components/Product";

function ProductPage() {
  const { productId } = useParams();
  const { data, loading } = useFetch({ url: `/products/${productId}` });

  return (
    <article>
      <Product data={data} loading={loading} />
    </article>
  );
}

export default ProductPage;