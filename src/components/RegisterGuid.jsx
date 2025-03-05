import SentimentSatisfiedRoundedIcon from '@mui/icons-material/SentimentSatisfiedRounded';
import HighlightOffRoundedIcon from '@mui/icons-material/HighlightOffRounded';

function RegisterGuid({ handleClose }) {
  return (
    <>
      <HighlightOffRoundedIcon onClick={handleClose} className="my-1 hover:text-slate-400 cursor-pointer" />
      <main className='smaller p-2'>
        <ul className='flex flex-col justify-between items-start space-y-4'>
          <li className='flex items-center'>
            <span className='inline-block bg-emerald-400 text-white rounded-full py-2 px-4 ml-2'>1</span>
            <p>نام خود را به شکل صحیح و بدون استفاده از علائم و اعداد وارد کنید. توجه داشته باشید تعداد حروف نام شما باید بین 3 تا 15 حرف فارسی باشد!</p>
          </li>
          <li className='flex items-center'>
            <span className='inline-block bg-emerald-400 text-white rounded-full py-2 px-4 ml-2'>2</span>
            <p>نام خانوادگی خود را به شکل صحیح و بدون استفاده از علائم، کاراکترهای خاص و اعداد وارد کنید. توجه داشته باشید تعداد حروف نام خانوادگی شما باید بین 3 تا 25 حرف فارسی باشد!</p>
          </li>
          <li className='flex items-center'>
            <span className='inline-block bg-emerald-400 text-white rounded-full py-2 px-4 ml-2'>3</span>
            <p>شماره تماس خود را بدون استفاده از 0 و به شکل صحیح 10 رقمی تنها با استفاده از اعدادا وارد کنید!</p>
          </li>
          <li className='flex items-center'>
            <span className='inline-block bg-emerald-400 text-white rounded-full py-2 px-4 ml-2'>4</span>
            <p>رمز عبور شما باید بین 8 تا 16 حرف انگلیسی شامل حداقل یک عدد، یک حرف بزرگ و یک حرف کوچک باشد. توجه داشته باشید رمز عبور شما نباید شامل علائم و کاراکترهای خاص باشد!</p>
          </li>
          <li className='flex items-center'>
            <span className='inline-block bg-emerald-400 text-white rounded-full py-2 px-4 ml-2'>5</span>
            <p>در صورتی که قبلا با شماره تماس خود ثبت نام کرده‌اید روی گزینه "ورود" کلیک کرده و وارد اکانت کاربری خود شوید.</p>
          </li>
          <li className='flex items-center'>
            <span className='inline-block bg-emerald-400 text-white rounded-full py-2 px-4 ml-2'>6</span>
            <p>در صورت فراموشی رمز عبور می‌توانید با کلیک روی گزینه "بازیابی رمز عبور" وارد صفحه جدیدی شده و با وارد کردن شماره تماس خود اقدام به تغییر رمز عبور اکانت خود نمایید!</p>
          </li>
          <li className='flex items-center'>
            <span className='inline-block bg-emerald-400 text-white rounded-full py-2 px-3 ml-2'>
              <SentimentSatisfiedRoundedIcon />
            </span>
            <p>در صورت نیاز به راهنمایی بیشتر می‌توانید با پشتیبانی سایت در ارتباط باشید.</p>
          </li>
        </ul>
      </main>
    </>

  );
}

export default RegisterGuid;