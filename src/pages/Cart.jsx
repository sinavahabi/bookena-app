import { useDispatch, useSelector } from "react-redux";
import { useEffect, useRef, useState } from 'react';
import cartBackground from '../assets/images/cart-background.png';
import { translateNumbers } from '../functions/translator';
import ShoppingCartRoundedIcon from '@mui/icons-material/ShoppingCartRounded';
import RemoveShoppingCartRoundedIcon from '@mui/icons-material/RemoveShoppingCartRounded';
import { CircularLoading } from '../components/Loading';
import { useFetch } from "../hooks/useFetch";
import Products from '../components/Products';
import { changeStatus } from '../store/cart-slice';
import { decryption } from "../token/security";
import { secretKeys } from "../conf/token";

function Cart() {
  const dispatch = useDispatch();
  const purchaseBtn = useRef(null);
  const [sendRequest, setSendRequest] = useState(false);
  const [params, setParams] = useState({ productIds: [] });
  const { cartItems: currentCartItems, status } = useSelector(state => state.cart);
  const { data, loading } = useFetch({ url: `/products/cart-items`, method: 'POST', params, sendRequest });

  useEffect(() => {
    if (status === 'loading') setSendRequest(false);
    if (status === 'succeeded' && currentCartItems.productIds.length !== 0) {
      setParams({ productIds: currentCartItems.productIds });
      setSendRequest(true);
    }
  }, [currentCartItems.productIds, status]);

  const handleCartRemove = () => {
    dispatch(changeStatus({
      params: {
        trackingCode: currentCartItems.trackingCode,
        status: 'FAILED'
      }, headers: {
        Authorization: `Bearer ${decryption(secretKeys.jwtToken, 'jt')}`
      }
    }));
  };

  return (
    <section className='mt-3 main'>
      {/* {showModal && <Modal modalTitle={'خرید موفق!'} showModal={showModal} setShowModal={setShowModal} children={<div>{modalChildren}</div>} />} */}
      <div className={`relative flex justify-center items-start`}>
        <img src={cartBackground} alt='cart-shop-img' className={`opacity-80 w-800 -z-10 absolute hidden dark:hidden md:block ${currentCartItems.userId ? 'h-700' : 'h-600'}`} />
      </div>
      {currentCartItems.userId && <button
        type='button'
        className='btn btn-error medium block mx-auto mb-6'
        onClick={handleCartRemove}
      >
        {`حذف همه (${currentCartItems.quantity})`}
        <RemoveShoppingCartRoundedIcon className='mr-2' />
      </button>}

      {status === 'loading'
        ? <CircularLoading isDark />
        : currentCartItems.userId
          ? <Products data={data} loading={loading} />
          : <div className='p-4 text-center lg:text-xl md:text-lg xs:text-base text-sm'>محصولی در سبد خرید وجود ندارد!</div>}

      {currentCartItems.userId && <button
        ref={purchaseBtn}
        type='button'
        className={`btn btn-success medium ${purchaseBtn?.current?.disabled ? 'opacity-60 cursor-not-allowed' : 'opacity-100 cursor-pointer'} ${status !== 'loading' ? 'block w-auto' : 'flex justify-center items-center w-32'}  mx-auto mt-6`}
        onClick={() => { }}
      >
        {status === 'loading' && <CircularLoading />}
        {`خرید نهایی (${currentCartItems.quantity})`}
        <br />
        {`${translateNumbers(currentCartItems.totalAmount, true)} تومان`}
        {<ShoppingCartRoundedIcon className='mr-2' />}
      </button>}
      <img src={cartBackground} alt={'cart-shop-img'} className={`opacity-80 block dark:hidden md:hidden mx-auto ${currentCartItems.userId ? '' : 'absolute top-40'}`} />
    </section>
  );
}

export default Cart;