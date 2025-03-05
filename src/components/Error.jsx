import errorImg from '../assets/images/error.png';
import ReportProblemRoundedIcon from '@mui/icons-material/ReportProblemRounded';

function Error({ message }) {
  return (
    <section className='main flex flex-col justify-center items-center min-h-screen'>
      <div dir='ltr' className='error w-4/5 mx-auto rounded-xl bg-red-400 h-800 flex flex-col items-center justify-center space-y-6'>
        <img src={errorImg} alt='error' className='w-4/5 mx-auto rounded-xl' />
        <div className="animate-bounce flex items-center flex-col sm:flex-row">
          <ReportProblemRoundedIcon className='mr-1 mb-2 text-white large' />
          <p className='large text-white text-center'>{message}</p>
        </div>
      </div>
    </section>
  );
}

export default Error;
