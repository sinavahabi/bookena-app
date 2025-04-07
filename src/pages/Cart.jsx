import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from 'react';
import cartBackground from '../assets/images/cart-background.png';
import { translateNumbers } from '../functions/translator';
import ShoppingCartRoundedIcon from '@mui/icons-material/ShoppingCartRounded';
import RemoveShoppingCartRoundedIcon from '@mui/icons-material/RemoveShoppingCartRounded';
import { CircularLoading } from '../components/Loading';
import { useFetch } from "../hooks/useFetch";
import Products from '../components/Products';
import { changeStatus } from '../store/cart-slice';
import { decryption, encryption } from "../token/security";
import { secretKeys } from "../conf/token";
import { toast } from "react-toastify";
import { conf } from "../conf/config";
import PanToolAltOutlinedIcon from '@mui/icons-material/PanToolAltOutlined';
import { Link } from "react-router-dom";

function Cart() {
  const dispatch = useDispatch();
  const [sendRequest, setSendRequest] = useState(false);
  const [sendZarinpalRquest, setSendZarinpalRequest] = useState(false);
  const [zarinpalParams, setZarinpalParams] = useState({ amount: 0 });
  const [params, setParams] = useState({ productIds: [] });
  const { cartItems: currentCartItems, status } = useSelector(state => state.cart);
  // const username = useSelector(state => state.currentUser.mobileNumber);
  const { data, loading } = useFetch({ url: `/products/cart-items`, method: 'POST', params, sendRequest });
  const { data: zarinpalResult, loading: gatewayLoading } = useFetch({ url: `/zarinpal/gateway-payment`, method: 'POST', params: zarinpalParams, sendRequest: sendZarinpalRquest, headers: { Authorization: `Bearer ${decryption(secretKeys.jwtToken, 'jt')}` } });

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

  const goToPaymentGateWay = () => {
    toast.info('در حال انتقال به درگاه پرداخت...', { position: 'bottom-center', className: 'sahel', autoClose: 2000, closeButton: false });
    setSendZarinpalRequest(true);
    setZarinpalParams({ amount: currentCartItems.totalAmount });
  };

  /* description: `خرید ${currentCartItems.quantity} عدد محصول به قیمت مجموع ${currentCartItems.totalAmount} از وبسایت بوکنا برای کاربر به شماره +98${username}` */

  useEffect(() => {
    const { responseStatus } = zarinpalResult;
    if (responseStatus !== 0) {
      if (responseStatus === 200) {
        // Redirect user to gateway page
        encryption(secretKeys.latestCartPaymentAmount, 'lcpa', JSON.stringify(currentCartItems.totalAmount));
        setTimeout(() => window.location.href = `${conf.gatewayRedirectUrl}/${zarinpalResult.data.data.authority}`, 1000);
      } else {
        console.error(zarinpalResult);
        toast.error('عملیات با خطا مواجه شد!', { position: 'top-center', className: 'sahel', autoClose: 3000 });
        setSendZarinpalRequest(false);
      }
    }
  }, [zarinpalResult, currentCartItems.totalAmount]);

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
        type='button'
        disabled={gatewayLoading}
        className={`btn btn-success medium ${gatewayLoading ? 'opacity-60 cursor-not-allowed' : 'opacity-100 cursor-pointer'} ${!gatewayLoading ? 'flex w-auto justify-center items-center' : 'flex justify-center items-center w-32'}  mx-auto mt-6`}
        onClick={goToPaymentGateWay}
      >
        {gatewayLoading ? <CircularLoading /> : `خرید نهایی (${currentCartItems.quantity})`}
        {gatewayLoading
          ? (
            null
          ) : (
            <>
              <br />
              {`${translateNumbers(currentCartItems.totalAmount, true)} تومان`}
              <ShoppingCartRoundedIcon className='mr-2' />
            </>
          )}
      </button>}
      <div className={`w-full flex items-center medium my-4 mx-3`}>
        <Link
          to="/products"
          className="p-2 border-2 rounded-xl border-gray-400 text-gray-400 hover:border-gray-700 hover:text-gray-700"
        >
          {currentCartItems.userId ? `انتخاب محصولات بیشتر` : 'شروع خرید'}
          <PanToolAltOutlinedIcon
            className="!text-inherit hover:!text-inherit lg:!w-8 lg:!h-8 md:!w-7 md:!h-7 !w-6 !h-6"
            style={{ transform: 'rotate(270deg)' }}
          />
        </Link>
      </div>
      <img src={cartBackground} alt={'cart-shop-img'} className={`opacity-80 block dark:hidden md:hidden mx-auto ${currentCartItems.userId ? '' : 'absolute top-40'}`} />
    </section>
  );
}

export default Cart;