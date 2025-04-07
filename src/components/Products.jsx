import { NavLink, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { changeStatus, createCart, updateCart } from '../store/cart-slice';
import { conf } from '../conf/config';
import { translateNumbers, translateWords } from '../functions/translator';
import generateNumbers from '../functions/generateNumbers';
import ProductsLoading from './ProductsLoading';
import ModeRoundedIcon from '@mui/icons-material/ModeRounded';
import ClassRoundedIcon from '@mui/icons-material/ClassRounded';
import AutoStoriesRoundedIcon from '@mui/icons-material/AutoStoriesRounded';
import AttachMoneyRoundedIcon from '@mui/icons-material/AttachMoneyRounded';
import DateRangeRoundedIcon from '@mui/icons-material/DateRangeRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import AddShoppingCartRoundedIcon from '@mui/icons-material/AddShoppingCartRounded';
import RemoveRoundedIcon from '@mui/icons-material/RemoveRounded';
import { decryption } from '../token/security';
import { secretKeys } from '../conf/token';

function Products({ data, loading }) {
  const dispatch = useDispatch();
  const location = useLocation();
  const { cartItems: currentCartItems } = useSelector(state => state.cart);
  const isUserLoggedIn = useSelector(state => state.currentUser.isAuthenticated);
  const currentUserId = useSelector(state => state.currentUser.id);

  const handleCartIncrement = (id, amount) => {
    if (currentCartItems.userId) {
      dispatch(updateCart({
        params: {
          trackingCode: currentCartItems.trackingCode,
          quantity: currentCartItems.quantity + 1,
          totalAmount: currentCartItems.totalAmount + amount,
          productIds: [...currentCartItems.productIds, id],
          userId: currentCartItems.userId
        },
        headers: {
          Authorization: `Bearer ${decryption(secretKeys.jwtToken, 'jt')}`
        }
      }));
    } else {
      dispatch(createCart({
        params: {
          quantity: 1,
          totalAmount: amount,
          productIds: [id],
          userId: currentUserId
        }, headers: {
          Authorization: `Bearer ${decryption(secretKeys.jwtToken, 'jt')}`
        }
      }));
    }
  };

  const handleCartDecrement = (id, amount) => {
    if (currentCartItems.quantity !== 1) {
      dispatch(updateCart({
        params: {
          trackingCode: currentCartItems.trackingCode,
          quantity: currentCartItems.quantity - 1,
          totalAmount: currentCartItems.totalAmount - amount,
          productIds: currentCartItems.productIds.filter(productId => productId !== id),
          userId: currentCartItems.userId
        },
        headers: {
          Authorization: `Bearer ${decryption(secretKeys.jwtToken, 'jt')}`
        }
      }));
    } else {
      dispatch(changeStatus({
        params: {
          trackingCode: currentCartItems.trackingCode,
          status: 'FAILED'
        }, headers: {
          Authorization: `Bearer ${decryption(secretKeys.jwtToken, 'jt')}`
        }
      }));
    }
  };

  return (
    <main className='main container mx-auto'>
      {data.responseStatus !== 0 && data.data.products?.length === 0 && <div className='p-4 text-center lg:text-xl md:text-lg xs:text-base text-sm'>محصولی جهت نمایش یافت نشد</div>}
      <div className='grid xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 gap-8 mt-2'>
        {loading
          ? generateNumbers(1, 8).map(number => <ProductsLoading key={number} />)
          : data.responseStatus !== 0 && data.data.products?.map(product => {
            const { id, imageUrl, title, author, genre, pages, price, publishedYear } = product;
            const isItemInCart = currentCartItems.productIds.includes(id);
            return (
              <div className='products hover:rotate-3 transition dark:shadow-lg dark:shadow-zinc-700 shadow-2xl shadow-zinc-400 rounded-lg h-9/12 min-w-250 w-3/5 mx-auto sm:w-full bg-white dark:bg-zinc-800' key={id}>
                <h2 dir='ltr' className='large px-2 font-medium text-center text-white bg-gray-500 py-2 rounded-t-lg truncate'>{title}</h2>
                <img src={`${conf.baseWebServicePath}/${imageUrl}`} className='h-40 mx-auto mt-2' alt='book-cover' />
                <div className='details p-2 flex flex-col space-y-3'>
                  <div className='flex items-center'>
                    <ModeRoundedIcon className='ml-1 text-slate-600 dark:text-gray-300' />
                    <h4 className='medium'>نویسنده:</h4>&nbsp;
                    <h5 dir='ltr' className='inline medium truncate'>{author}</h5>
                  </div>
                  <div className='flex items-center'>
                    <ClassRoundedIcon className='ml-1 text-slate-600 dark:text-gray-300' />
                    <h5 className='text-sm lg:text-lg md:text-base'>دسته‌بندی: {translateWords(genre)}</h5>
                  </div>
                  <div className='flex items-center'>
                    <AutoStoriesRoundedIcon className='ml-1 text-slate-600 dark:text-gray-300' />
                    <p className='smaller'>تعداد صفحات: {translateNumbers(pages)}</p>
                  </div>
                  <div className='flex items-center justify-between'>
                    <div className='flex justify-center items-center flex-wrap'>
                      <AttachMoneyRoundedIcon className='ml-1 text-slate-600 dark:text-gray-300' />
                      <p className='smaller'>قیمت: {translateNumbers(price, true)} تومان</p>
                    </div>
                    {isUserLoggedIn
                      ? isItemInCart
                        ? (
                          <div className='flex justify-center items-center'>
                            <button
                              className='btn btn-circle hover:btn-primary focus:btn-primary w-7 h-7 ml-2'
                              type='button'
                            >
                              <AddRoundedIcon className='!w-6 !h-6 pb-1 pl-1' />
                            </button>
                            <p>1</p>
                            <button className='btn btn-circle hover:btn-error focus:btn-error w-7 h-7 mr-2' type='button' onClick={() => handleCartDecrement(id, price)}>
                              <RemoveRoundedIcon className='!w-6 !h-6 pb-1 pl-1' />
                            </button>
                          </div>
                        ) : (
                          <button
                            className='btn btn-circle btn-success w-8 h-8'
                            type='button'
                            onClick={() => handleCartIncrement(id, price)}
                          >
                            <AddShoppingCartRoundedIcon className='mt-1' />
                          </button>
                        ) : (
                        <NavLink className='btn btn-circle btn-success w-8 h-8 flex justify-center items-center' to='/login'>
                          <AddShoppingCartRoundedIcon className='mt-1' />
                        </NavLink>
                      )}
                  </div>
                  <div className='flex justify-between items-center'>
                    <div className='flex items-center'>
                      <DateRangeRoundedIcon className='ml-1 text-slate-600 dark:text-gray-300' />
                      <p className='smaller'>تاریخ انتشار: {translateNumbers(publishedYear)}</p>
                    </div>
                    {/* {isCart
                      ? <button className='btn btn-error font-semibold smaller' onClick={() => removeCartItem(product)}>{`حذف (${itemQuantity})`}</button>
                      : isProducts
                        ? <NavLink
                          to={`products/${id}`} state={{ previousPath: location.pathname }}
                          className='btn btn-primary small'
                          onClick={() => location.pathname ? encryption('A1DBD3FBC2B9D5AC', 'pp', location.pathname) : encryption('A1DBD3FBC2B9D5AC', 'pp', decryption('A1DBD3FBC2B9D5AC', 'pp'))}
                        >نمایش بیشتر</NavLink>
                        : <span
                          onClick={() => {
                            navigate(`/products/${id}`, { state: { previousPath: location.pathname } });
                            location.pathname ? encryption('A1DBD3FBC2B9D5AC', 'pp', location.pathname) : encryption('A1DBD3FBC2B9D5AC', 'pp', decryption('A1DBD3FBC2B9D5AC', 'pp'));
                          }}
                          className='btn btn-primary small cursor-pointer'
                        >نمایش بیشتر</span>} */}
                    <NavLink
                      to={`/products/${id}`} state={{ previousPath: location.pathname }}
                      className='btn btn-primary small'
                    >نمایش بیشتر</NavLink>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </main>
  );
}
// onClick={() => location.pathname ? encryption(secretKeys.previousPath, 'pp', location.pathname) : encryption(secretKeys.previousPath, 'pp', decryption(secretKeys.previousPath, 'pp'))}

export default Products;
