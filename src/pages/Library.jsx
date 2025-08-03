import './Library.scss';
import { useSelector } from "react-redux";
import { secretKeys } from "../conf/token";
import { useFetch } from "../hooks/useFetch";
import { decryption } from "../token/security";
import { translateDate, translateNumbers } from "../functions/translator";
import { useEffect, useState } from "react";
import emptyShelfCover from '../assets/images/empty-shelf.png';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import DownloadIcon from '@mui/icons-material/Download';
import LibraryProductsLoading from "../components/LibraryProductsLoading";
import { NavLink } from "react-router-dom";
import { conf } from "../conf/config";
import Pagination from '../components/Pagination';

function Library() {
  const limit = 1;
  const [pageNum, setPageNum] = useState(1);
  const userid = useSelector(state => state.currentUser.id);
  const [sendRequest, setSendRequest] = useState(false);
  const [params, setParams] = useState({ productIds: [] });
  const { data: products, loading: productsLoading } = useFetch({ url: `/products/cart-items`, method: 'POST', params, sendRequest });
  const { data, loading } = useFetch({ url: `/cart/filter-list/${pageNum}/${limit}?userid=${userid}&status=PAID`, headers: { Authorization: `Bearer ${decryption(secretKeys.jwtToken, 'jt')}` } });

  useEffect(() => {
    const { responseStatus } = data;
    if (responseStatus !== 0) {
      if (responseStatus === 200 && data.data.carts.length > 0) {
        setParams({ productIds: data.data.carts[0].productIds });
        setSendRequest(true);
      } else {
        setSendRequest(false);
      }
    }
  }, [data]);

  useEffect(() => {
    if (productsLoading) setSendRequest(false);
  }, [productsLoading]);

  return (
    <main className={`main larger`}>
      <ul>
        {loading || productsLoading ? (
          // Display placeholders when loading
          <LibraryProductsLoading />
        ) : data.responseStatus !== 0 && data.data.carts?.length === 0
          ? (
            // Display message if no bought products available
            <div>
              <div className='p-4 text-center lg:text-xl md:text-lg xs:text-base text-sm'>محصولی جهت نمایش یافت نشد</div>
              <img src={emptyShelfCover} className='h-52 w-68 sm:h-400 sm:w-600 mx-auto mt-2' alt='shelf-cover' />
            </div>
          ) : (
            // Display bought products if available
            data.responseStatus !== 0 && data.data.carts.map((bp, index) => (
              <article key={index}>
                <div className="titles dark:bg-zinc-700 bg-slate-100 py-2 px-1 flex flex-col sm:flex-row items-center mt-1 medium space-y-2 sm:space-y-0">
                  <span className='hidden sm:inline bg-pink-400 text-white rounded-full py-2 px-4'>{index + 1}</span>
                  <p className='mr-0 sm:mr-2 bg-sky-400 text-white p-2 rounded-xl w-full text-center sm:w-auto'>{`تاریخ خرید: ${translateDate(bp?.updatedAt)}`}<EventAvailableIcon className='mr-1' /></p>
                  <span className='hidden sm:inline' style={{ flexGrow: 15 }}></span>
                  <p className='bg-green-400 text-white p-2 rounded-xl w-full text-center sm:w-auto'>{`قیمت کل: ${translateNumbers(bp?.totalAmount, true)} تومان`}<AssignmentTurnedInIcon className='mr-1' /></p>
                  <span className='hidden sm:inline' style={{ flexGrow: 15 }}></span>
                </div>
                <span className='inline-block mt-2 sm:hidden sm:mt-0 bg-pink-400 text-white rounded-full py-2 px-4'>{index + 1}</span>
                <li>
                  <ul className='flex items-center justify-center flex-wrap py-3'>
                    {products.responseStatus !== 0 && products.data.products.map((row, i) => (
                      <div key={i}>
                        <li className='mx-2 my-3'>
                          <NavLink to={`/products/${row.id}`} className='flex flex-col justify-between items-center rounded-md dark:shadow-lg dark:shadow-zinc-700 dark:bg-zinc-800 shadow-2xl shadow-zinc-400 w-72 h-80 p-2'>
                            <h2 className='small font-medium text-center dark:text-slate-200 text-gray-700'>{row.title}</h2>
                            <img src={`${conf.baseWebServicePath}/${row.imageUrl}`} className='h-40 mx-auto mt-2' alt='book-cover' />
                            <div className="w-full flex justify-between items-center flex-wrap mt-2">
                              <h4 className='smaller font-medium dark:text-slate-100 text-gray-500'>{row.author}</h4>
                              <p className='smaller dark:text-slate-100 text-gray-500'>1 عدد</p>
                            </div>
                          </NavLink>
                        </li>
                        <a
                          href={`${conf.baseWebServicePath}/${row.link}`}
                          className='product-download-link inline-block text-center w-4/5 ml-4 mr-7 my-2 p-2 bg-white shadow-2xl shadow-zinc-400 dark:shadow-lg dark:shadow-zinc-700 dark:bg-zinc-800 rounded-lg text-blue-500 small'
                          download
                        >
                          لینک دانلود <DownloadIcon />
                        </a>
                      </div>
                    ))}
                  </ul>
                </li>
              </article>
            ))
          )}
      </ul>
      <Pagination totalCount={data.data.total} limit={limit} pageNum={pageNum} setPageNum={setPageNum} loading={loading} title={'خریدهای قبلی'} />
    </main>
  );
}

export default Library;