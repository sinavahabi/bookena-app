import { useEffect, useState } from "react";
import { useFetch } from "../hooks/useFetch";
import { decryption } from "../token/security";
import { secretKeys } from "../conf/token";
import { toast } from "react-toastify";
import { NavLink } from "react-router-dom";
import Pagination from "../components/Pagination";
import Products from "../components/Products";
import { useSelector } from "react-redux";
import { translateWords, translateWordsToEn } from "../functions/translator";

function Filters() {
  const limit = 8;
  const [pageNum, setPageNum] = useState(1);
  const filterType = useSelector(state => state.filter.filterType);
  const { data: filteredProducts, loading } = useFetch({ url: `/products/search/${pageNum}/${limit}?q=${filterType || translateWordsToEn(decryption(secretKeys.savedFilter, 'sf'))}` });

  useEffect(() => {
    if (filterType || decryption(secretKeys.savedFilter, 'sf')) {
      toast.info(`دسته بندی: "${translateWords(filterType) || decryption(secretKeys.savedFilter, 'sf')}"`, { position: 'bottom-right', className: 'sahel', autoClose: 3000, closeButton: false });
    } else {
      toast.warn('ابتدا دسته‌بندی مورد نظر خود را وارد کنید!', { position: 'bottom-left', className: 'sahel', autoClose: 3000 });
    }
  }, [filterType]);

  return (
    <main>
      {filterType || decryption(secretKeys.savedFilter, 'sf')
        ? <section>
          <Products data={filteredProducts} loading={loading} />
          <Pagination totalCount={filteredProducts.data.total} limit={limit} pageNum={pageNum} setPageNum={setPageNum} loading={loading} />
        </section>
        : <div className='main flex flex-col justify-center items-center space-y-4'>
          <p className='medium text-red-400'>دسته بندی مورد نظر خود را وارد کنید!</p>
          <NavLink to='/' className='btn btn-dark medium hover:bg-slate-600 focus:ring-slate-800 order-3 md:order-3'>بازگشت به خانه</NavLink>
        </div>
      }
    </main>
  );
}

export default Filters;
