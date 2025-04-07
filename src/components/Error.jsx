import errorImg from '../assets/images/error.png';
import ReportProblemRoundedIcon from '@mui/icons-material/ReportProblemRounded';
import CachedOutlinedIcon from '@mui/icons-material/CachedOutlined';

function Error({ message }) {
  return (
    <section className='main flex flex-col justify-center items-center min-h-screen'>
      <div dir='ltr' className='error w-4/5 mx-auto rounded-xl bg-red-400 h-800 flex flex-col items-center justify-center space-y-6'>
        <img src={errorImg} alt='error' className='w-4/5 mx-auto rounded-xl' />
        <div className="animate-bounce flex items-center flex-col sm:flex-row">
          <ReportProblemRoundedIcon className='mr-1 mb-2 text-white large' />
          <p className='large text-white text-center'>{message}</p>
        </div>
        <button onClick={() => window.location.reload()} className='btn btn-dark hover:bg-slate-500 hover:border-slate-500 focus:ring-0 focus:ring-offset-0 small flex justify-center items-center'>
          <CachedOutlinedIcon />
          تلاش دوباره
        </button>
      </div>
    </section>
  );
}

export default Error;
