import SentimentVeryDissatisfiedOutlinedIcon from '@mui/icons-material/SentimentVeryDissatisfiedOutlined';
import CreditScoreOutlinedIcon from '@mui/icons-material/CreditScoreOutlined';
import ClearOutlinedIcon from '@mui/icons-material/ClearOutlined';

function PaymentBill({ refId, cardPan, status }) {
  return (
    <section className="w-full flex items-center justify-center">
      <div className="shadow-2xl w-1/2 min-w-80 max-w-2xl rounded-xl flex flex-col space-y-12 items-center px-4">
        <h2 className="large font-bold bg-sky-400 w-full rounded-b-full text-center text-white p-2">جزئیات پرداخت</h2>
        <div className="w-full flex justify-between items-center space-x-3 text-slate-500">
          <p>{refId || <ClearOutlinedIcon />}</p>
          <h4 className="medium font-semibold">شماره تراکنش</h4>
        </div>
        <div className="w-full flex justify-between items-center space-x-3 text-slate-500">
          <p>{cardPan || <ClearOutlinedIcon />}</p>
          <h4 className="medium font-semibold">شماره کارت</h4>
        </div>
        <h3 className="large font-bold bg-teal-400 w-full rounded-t-full text-center text-white p-2">
          {status ? 'موفق' : 'ناموفق'}
          {status
            ? (
              <CreditScoreOutlinedIcon className='mr-1' />
            ) : (
              <SentimentVeryDissatisfiedOutlinedIcon className='mr-1' />
            )}
        </h3>
      </div>
    </section>
  );
}

export default PaymentBill;