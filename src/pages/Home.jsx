import './Home.scss';
import { Link } from 'react-router-dom';
import bookStoreImg from '../assets/images/book-store.jpg';
import img1 from '../assets/images/carousel (1).jpg';
import img2 from '../assets/images/carousel (2).jpg';
import img3 from '../assets/images/carousel (3).jpg';
import img4 from '../assets/images/carousel (4).jpg';
import Carousel from '../components/Carousel';
import PersonAddAltRoundedIcon from '@mui/icons-material/PersonAddAltRounded';
import PasswordRoundedIcon from '@mui/icons-material/PasswordRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import DvrRoundedIcon from '@mui/icons-material/DvrRounded';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import EmojiEmotionsRoundedIcon from '@mui/icons-material/EmojiEmotionsRounded';
import CampaignRoundedIcon from '@mui/icons-material/CampaignRounded';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import ClassRoundedIcon from '@mui/icons-material/ClassRounded';
import ShoppingBasketRoundedIcon from '@mui/icons-material/ShoppingBasketRounded';
import DoneAllRoundedIcon from '@mui/icons-material/DoneAllRounded';
import { useSelector } from 'react-redux';

function Home() {
  const images = [
    img1,
    img2,
    img3,
    img4
  ];
  const isUserLoggedIn = useSelector(state => state.currentUser.isAuthenticated);

  return (
    <section className="main w-11/12 2xl:w-4/5 mx-auto">
      <div className='grid grid-cols-5 p-3 gap-5'>
        <div className="relative col-span-5 md:col-span-3 lg:col-span-2 row-span-1 md:order-1 order-3">
          <img className=' w-full h-full rounded-md' src={bookStoreImg} alt="book-store" />
          <div
            className="bg-orange-400 p-2 medium w-3/5 rounded-lg absolute top-0 xs:top-12 md:top-20 left-0 xs:right-56 md:right-48 lg:right-60 h-12 xs:h-14 md:h-16 flex justify-center items-center text-white top-slogan"
          >
            <EmojiEmotionsRoundedIcon className='ml-1' />
            تخفیف ویژه
            <CampaignRoundedIcon className='!w-8 !h-8 mr-1' />
          </div>
          <div
            className="bg-teal-300 p-2 small w-11/12 rounded-lg absolute bottom-0 xs:top-80 md:top-72 xl:top-[420px] right-0 xs:-right-8 md:-right-4 lg:-right-12 h-14 xs:h-16 md:h-20 flex justify-center items-center text-white bottom-slogan"
          >
            <ShoppingBasketRoundedIcon className='ml-1' />
            در کوتاه‌ترین زمان ممکن کتاب مورد علاقه‌ت رو تهیه کن
            <DoneAllRoundedIcon className='!w-8 !h-8 mr-1' />
          </div>
        </div>
        <div className="col-span-5 xl:col-span-3 row-span-1 order-1 md:order-3 xl:order-2 xl:row-span-2">
          <Carousel autoSlide>
            {[
              ...images.map(s => <img src={s} alt='img' className='rounded-lg' />)
            ]}
          </Carousel>
        </div>
        <div className="col-span-5 md:col-span-2 lg:col-span-3 xl:col-span-2 row-span-1 order-2 xl:order-3">
          <div className="flex flex-col justify-around items-center space-y-8 home-menu-shadow rounded-lg h-full p-3 small">
            <Link
              to='/products'
              className='flex justify-center items-center w-3/4 transition-all duration-500 hover:w-full hover:bg-slate-400 hover:text-white p-3 rounded'
            >
              نمایش محصولات
              <MenuBookRoundedIcon className='mr-1' />
            </Link>
            {isUserLoggedIn ? (
              <>
                <Link
                  to='/dashboard'
                  className='flex justify-center items-center w-3/4 transition-all duration-500 hover:w-full hover:bg-slate-400 hover:text-white p-3 rounded'
                >
                  حساب کاربری
                  <DashboardRoundedIcon className='mr-1' />
                </Link>
                <Link
                  to='/library'
                  className='flex justify-center items-center w-3/4 transition-all duration-500 hover:w-full hover:bg-slate-400 hover:text-white p-3 rounded'
                >
                  کتابخانه
                  <ClassRoundedIcon className='mr-1' />
                </Link>
              </>
            ) : (
              <>
                <Link
                  to='/register'
                  className='flex justify-center items-center w-3/4 transition-all duration-500 hover:w-full hover:bg-slate-400 hover:text-white p-3 rounded'
                >
                  عضویت در سایت
                  <PersonAddAltRoundedIcon className='mr-1' />
                </Link>
                <Link
                  to='/login'
                  className='flex justify-center items-center w-3/4 transition-all duration-500 hover:w-full hover:bg-slate-400 hover:text-white p-3 rounded'
                >
                  ورود به حساب
                  <LoginRoundedIcon className='mr-1' />
                </Link>
                <Link
                  to='/'
                  className='flex justify-center items-center w-3/4 transition-all duration-500 hover:w-full hover:bg-slate-400 hover:text-white p-3 rounded'
                >
                  فراموشی رمز عبور
                  <PasswordRoundedIcon className='mr-1' />
                </Link>
              </>
            )}
            <Link
              to='/about-us'
              className='flex justify-center items-center w-3/4 transition-all duration-500 hover:w-full hover:bg-slate-400 hover:text-white p-3 rounded'
            >
              درباره بوکنا
              <DvrRoundedIcon className='mr-1' />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;