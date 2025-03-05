import { useFetch } from '../hooks/useFetch';
import Products from '../components/Products';
import Pagination from '../components/Pagination';
import { useState } from 'react';

function ProductsPage() {
  const limit = 8
  const [pageNum, setPageNum] = useState(1);
  const { data, loading } = useFetch({ url: `/products/${pageNum}/${limit}` });

  return (
    <section>
      <Products data={data} loading={loading} />
      <Pagination totalCount={data.data.total} limit={limit} pageNum={pageNum} setPageNum={setPageNum} loading={loading} />
    </section>
  );
}

export default ProductsPage;