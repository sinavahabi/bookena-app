import { useLocation } from "react-router-dom";
import { translateWordsToEn } from "../functions/translator";
import { useFetch } from '../hooks/useFetch';
import { useState } from "react";
import Products from "../components/Products";
import Pagination from "../components/Pagination";

function Search() {
  const queryString = useLocation().search;
  const queryParams = new URLSearchParams(queryString);
  const query = queryParams.get('q');
  const limit = 8
  const [pageNum, setPageNum] = useState(1);
  const { data, loading } = useFetch({ url: `/products/search/${pageNum}/${limit}?q=${translateWordsToEn(query)}` });

  return (
    <section>
      <Products data={data} loading={loading} />
      <Pagination totalCount={data.data.total} limit={limit} pageNum={pageNum} setPageNum={setPageNum} loading={loading} />
    </section>
  );
}

export default Search;