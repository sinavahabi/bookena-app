import PaymentBill from "../components/PaymentBill";
import cartOrder from '../assets/images/purchase.gif';
import { NavLink } from "react-router-dom";
import ArrowCircleLeftOutlinedIcon from '@mui/icons-material/ArrowCircleLeftOutlined';

function AboutUs() {
  return (
    <section>
      about us
      <div className="w-full flex justify-center items-center flex-col space-y-4 p-2">
        <img className='w-48 h-48 sm:w-80 sm:h-80' src={cartOrder} alt="success-purchase" />
        <NavLink to='/library' className='btn btn-dark medium hover:bg-slate-600 focus:ring-slate-800 order-3 md:order-3'>
          برو به کتابخانه
          <ArrowCircleLeftOutlinedIcon className="mr-1" />
        </NavLink>
      </div>
      <PaymentBill refId={7956875} cardPan={'502229******5776'} status />
    </section>
  );
}

export default AboutUs;