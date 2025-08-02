import { useNavigate, NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { changeStatus, createCart, updateCart } from '../store/cart-slice';
import { conf } from '../conf/config';
import { translateNumbers, translateWords } from '../functions/translator';
import ProductLoading from './ProductLoading';
import DescriptionIcon from '@mui/icons-material/Description';
import AssignmentReturnIcon from '@mui/icons-material/AssignmentReturn';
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

function Product({ data, loading }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cartItems: currentCartItems } = useSelector(state => state.cart);
  const product = data.data;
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
    <main>
      {loading
        ? <ProductLoading />
        : data.responseStatus !== 0 && <div className='product dark:shadow-lg dark:shadow-zinc-700 sm:shadow-2xl shadow-zinc-400 rounded-lg min-h-max sm:min-h-400 md:min-h-500 lg:min-h-600 min-w-250 w-full sm:w-4/5 md:w-3/5 mx-auto mt-4 sm:mt-0'>
          <h2 dir='ltr' className='larger font-medium text-center text-white bg-gray-500 py-2 sm:rounded-t-lg truncate px-2'>{product.title}</h2>
          <img src={`${conf.baseWebServicePath}/${product.imageUrl}`} className='h-48 md:h-64 lg:h-80 mx-auto mt-2' alt='book-cover' />
          <div className='details p-2 flex flex-col space-y-3 '>
            <div className='flex md:justify-between md:items-center md:flex-row flex-col items-start'>
              <div className='flex items-center order-2 md:order-1 w-full'>
                <ModeRoundedIcon className='ml-1 text-slate-600 dark:text-gray-300' />
                <h4 className='medium'>نویسنده:</h4>&nbsp;
                <h5 className='inline-block medium truncate w-0 flex-grow'>{product.author}</h5>
              </div>
              <button
                type='button'
                className='btn btn-dark mb-3 md:mb-0 order-1 md:order-2 hover:bg-slate-500 focus:ring-0 focus:ring-offset-0 smaller w-20 md:w-24'
                onClick={() => /* !isFromBookshelf ? previousPath === '/' || isHomePage || decryption('126D9EB673FD4F19', 'hp')?.length === 4 ? navigate('/') : navigate(-1) : */ navigate(-1)}
              >
                بازگشت<AssignmentReturnIcon className='mr-2' />
              </button>
            </div>
            <div className='flex items-center'>
              <ClassRoundedIcon className='ml-1 text-slate-600 dark:text-gray-300' />
              <h5 className='text-md lg:text-xl md:text-lg'>دسته‌بندی: {translateWords(product.genre)}</h5>
            </div>
            <div className='flex items-center'>
              <AutoStoriesRoundedIcon className='ml-1 text-slate-600 dark:text-gray-300' />
              <p className='small'>تعداد صفحات: {translateNumbers(product.pages)}</p>
            </div>
            <div className='flex items-center'>
              <AttachMoneyRoundedIcon className='ml-1 text-slate-600 dark:text-gray-300' />
              <p className='small'>قیمت: {translateNumbers(product.price)} تومان</p>
            </div>
            <div className='flex items-center'>
              <DateRangeRoundedIcon className='ml-1 text-slate-600 dark:text-gray-300' />
              <p className='small'>تاریخ انتشار: {translateNumbers(product.publishedYear)}</p>
            </div>
            <div className='flex items-center'>
              <DescriptionIcon className='ml-1 text-slate-600 dark:text-gray-300' />
              <p className='small text-justify'>درباره کتاب: {product.about}</p>
            </div>
            <div className="navigation-buttons flex justify-between items-center flex-wrap">
              {/* {!isFromBookshelf
                ? previousPath === '/' || isHomePage || decryption('126D9EB673FD4F19', 'hp')?.length === 4
                  ? <button
                    disabled={Number(productId) === 1 ? true : false}
                    className={`btn hover:bg-slate-500 hover:text-white btn-circle w-8 h-8 medium ${Number(productId) === 1 ? 'opacity-60 cursor-not-allowed' : 'opacity-100 cursor-pointer'}`}
                    onClick={() => {
                      navigate(`${location.pathname.match(/\/(.*?)\//g)}${Number(productId) - 1}`);
                      setIsHomePage(true);
                    }
                    }
                  >
                    <FontAwesomeIcon icon={faArrowRight} />
                  </button>
                  : null
                : null} */}
              {isUserLoggedIn
                ? currentCartItems.productIds.includes(product.id)
                  ? <div className='flex justify-center items-center mx-auto'>
                    <button className='btn btn-circle hover:btn-primary focus:btn-primary w-7 h-7 ml-2' type='button'>
                      <AddRoundedIcon />
                    </button>
                    <p>1</p>
                    <button className='btn btn-circle hover:btn-error focus:btn-error w-7 h-7 mr-2' type='button' onClick={() => handleCartDecrement(product.id, product.price)}>
                      <RemoveRoundedIcon />
                    </button>
                  </div>
                  : <button className='btn btn-success medium w-1/4 min-w-90 text-center mx-auto' type='button' onClick={() => handleCartIncrement(product.id, product.price)}>
                    خرید<AddShoppingCartRoundedIcon className='mt-1 mr-1' />
                  </button>
                : <NavLink className='btn btn-success medium w-1/4 min-w-90 text-center mx-auto' to='/login'>
                  خرید<AddShoppingCartRoundedIcon className='mt-1 mr-1' />
                </NavLink>}
              {/* {!isFromBookshelf
                ? previousPath === '/' || isHomePage || decryption('126D9EB673FD4F19', 'hp')?.length === 4
                  ? <button
                    disabled={Number(productId) === products?.data?.length ? true : false}
                    className={`btn hover:bg-slate-500 hover:text-white btn-circle w-8 h-8 medium ${Number(productId) === products?.data?.length ? 'opacity-60 cursor-not-allowed' : 'opacity-100 cursor-pointer'}`}
                    onClick={() => {
                      navigate(`${location.pathname.match(/\/(.*?)\//g)}${Number(productId) + 1}`);
                      setIsHomePage(true);
                    }
                    }
                  >
                    <FontAwesomeIcon icon={faArrowLeft} />
                  </button>
                  : null
                : null} */}
            </div>
          </div>
        </div>}
    </main>
  );
}

export default Product;
