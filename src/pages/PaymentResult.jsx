import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { translateNumbers } from "../functions/translator";
import { decryption, encryption } from "../token/security";
import { useFetch } from "../hooks/useFetch";
import { secretKeys } from "../conf/token";
import { toast } from "react-toastify";
import { CircularLoading } from "../components/Loading";
import { useDispatch, useSelector } from "react-redux";
import PaymentBill from "../components/PaymentBill";
import ArrowCircleLeftOutlinedIcon from '@mui/icons-material/ArrowCircleLeftOutlined';
import cartOrder from '../assets/images/purchase.gif';
import { cartActions } from "../store/cart-slice";

function PaymentResult() {
  const dispatch = useDispatch();
  const { cartItems } = useSelector(state => state.cart);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const authority = queryParams.get("Authority");
  const paymentResult = queryParams.get("Status");
  const navigate = useNavigate();
  const [counter, setCounter] = useState(10);
  const [sendRequest, setSendRequest] = useState(false);
  const [sendPurchaseRequest, setSendPurchaseRequest] = useState(false);

  const { data, loading } = useFetch({
    url: '/zarinpal/payment-verification',
    method: 'POST',
    sendRequest,
    params: {
      amount: decryption(secretKeys.latestCartPaymentAmount, 'lcpa'),
      authority
    },
    headers: {
      Authorization: `Bearer ${decryption(secretKeys.jwtToken, 'jt')}`
    }
  });

  const { data: purchaseData, loading: purchaseLoading } = useFetch({
    url: '/cart/update-status',
    method: 'PUT',
    sendRequest: sendPurchaseRequest,
    params: {
      trackingCode: cartItems.trackingCode || decryption(secretKeys.latestCartTrackingCode, 'lctc'),
      status: 'PAID'
    }, headers: {
      Authorization: `Bearer ${decryption(secretKeys.jwtToken, 'jt')}`
    }
  });

  useEffect(() => {
    if (!authority || !paymentResult) navigate(-1);
  }, [authority, paymentResult, navigate]);

  useEffect(() => {
    if (paymentResult === 'NOK') {
      const timer = setInterval(() => setCounter(prev => prev > 0 ? prev - 1 : prev), 1000);
      if (counter === 0) {
        navigate('/');
        clearInterval(timer);
      };
      return () => clearInterval(timer);
    } else if (paymentResult === 'OK') {
      if (cartItems.trackingCode) encryption(secretKeys.latestCartTrackingCode, 'lctc', cartItems.trackingCode);
      setSendRequest(true);
    }
  }, [paymentResult, authority, counter, navigate, cartItems.trackingCode]);

  useEffect(() => {
    const { responseStatus } = data;
    if (responseStatus !== 0) {
      if (responseStatus === 200) {
        toast.success('پرداخت موفق', { position: 'top-center', className: 'sahel', autoClose: 3000 });
        setSendPurchaseRequest(true);
      } else {
        toast.error('عملیات با خطا مواجه شد!', { position: 'top-center', className: 'sahel', autoClose: 3000 });
        console.error(data);
      }
    }

    const { responseStatus: purchaseResStatus } = purchaseData;
    if (purchaseResStatus !== 0) {
      if (purchaseResStatus === 200) {
        dispatch(cartActions.clearCart());
        toast.success('خرید موفق', { position: 'top-center', className: 'sahel', autoClose: 3000 });
      } else if (purchaseResStatus === 202) {
        toast.info('خرید شما قبلا با موفقیت انجام شده است', { position: 'top-center', className: 'sahel', autoClose: 3000 });
      }
      else {
        toast.error('عملیات با خطا مواجه شد! به پشتیبانی سایت مراجعه نمایید', { position: 'top-center', className: 'sahel' });
        console.error(data);
      }
    }
  }, [data, purchaseData, dispatch]);

  return (
    <section className="main">
      {paymentResult === 'NOK' ? (
        <div className="flex flex-col justify-center items-center medium space-y-4">
          <div className="text-center text-red-600">تراکنش ناموفق بود</div>
          <div className="text-orange-400 text-center">{`انتقال به صفحه اصلی تا ${translateNumbers(counter)} ثانیه دیگر...`}</div>
          <NavLink to='/' className='btn btn-dark medium hover:bg-slate-600 focus:ring-slate-800 order-3 md:order-3'>بازگشت به صفحه اصلی</NavLink>
        </div>
      ) : paymentResult === 'OK' ? (
        loading
          ? (
            <div className="flex justify-center items-center gap-x-1 w-full text-slate-800">
              <p>درحال پردازش نتیجه پرداخت...</p>
              <CircularLoading isDark />
            </div>
          ) : (
            <article className="flex flex-col justify-center items-center space-y-8 p-1">
              {data.responseStatus !== 0 && <PaymentBill refId={data.data.data.ref_id} cardPan={data.data.data.card_pan} status={data.data.data.code === 100 || data.data.data.code === 101} />}
              {purchaseLoading
                ? (
                  <div className="text-center w-full p-3">درحال تکمیل عملیات خرید...</div>
                ) : purchaseData.responseStatus !== 0 && purchaseData.responseStatus === 200 || purchaseData.responseStatus === 202
                  ? (
                    <div className="w-full flex justify-center items-center flex-col space-y-4 p-2">
                      <img className='w-48 h-48 sm:w-80 sm:h-80' src={cartOrder} alt="success-purchase" />
                      <NavLink to='/library' className='btn btn-dark medium hover:bg-slate-600 focus:ring-slate-800 order-3 md:order-3'>
                        برو به کتابخانه
                        <ArrowCircleLeftOutlinedIcon className="mr-1" />
                      </NavLink>
                    </div>
                  ) : purchaseData !== 0 && purchaseData.responseStatus !== 200 || purchaseData.responseStatus !== 202
                    ? (
                      <div className="w-full p-2 text-red-400 text-center">
                        خطایی رخ داده است! به پشتیبانی سایت مراجعه نمایید
                      </div>
                    ) : (
                      null
                    )}
            </article>
          )
      ) : (
        null
      )}
    </section>
  );
}

export default PaymentResult;