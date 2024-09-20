import './Footer.scss';
import { NavLink } from 'react-router-dom';
import JDate from 'jalali-date';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faCalendar } from '@fortawesome/free-solid-svg-icons';
import copyrightImg from '../../assets/images/copyright.png';
import { useState } from 'react';

function Footer({ isBlur }) {
  const [isHovered, setIsHovered] = useState(false);

  // Create persian formatted date value
  const currentDate = new JDate();
  const [year, month, day] = currentDate.date;
  const formattedDate = `${year}/${String(month).padStart(2, '0')}/${String(day).padStart(2, '0')}`;

  return (
    <footer className={`footer min-h-300 min-w-250 flex flex-wrap justify-around items-center mt-6 py-3 px-2 dark:bg-gray-950 bg-gray-800 text-white ${isBlur ? 'blur-sm' : 'blur-none'}`}>
      <section className='footer-social-media order-3 w-full md:w-auto md:order-1 lg:order-1 text-center larger'>
        {formattedDate}
        <FontAwesomeIcon className='mr-1' icon={faCalendar} />
      </section>
      <section className="footer-e-namad order-1 w-full md:w-auto md:order-1 lg:order-1 text-center larger">
        <a referrerPolicy="origin" target="_blank" href="https://trustseal.enamad.ir/?id=525725&Code=LUGYXe46XbnfJdht29TeDLyEPVlwL8eV" className="inline-block">
          <img referrerPolicy="origin" src="https://trustseal.enamad.ir/logo.aspx?id=525725&Code=LUGYXe46XbnfJdht29TeDLyEPVlwL8eV" alt="" code="LUGYXe46XbnfJdht29TeDLyEPVlwL8eV" />
        </a>
      </section>
      <section className='footer-copyright order-3 mt-6 lg:mt-0 md:w-full lg:w-auto md:order-3 lg:order-2'>
        <div className='flex justify-center items-center'>
          <img src={copyrightImg} alt='copyright logo' className='h-16 sm:h-20 md:h-24 lg:h-28' />
          <p className='medium mr-2 '>تمامی حقوق این وبسایت متعلق به اپلیکیشن بوکنا می‌باشد!</p>
        </div>
      </section>
      <section className='footer-menu order-0 w-full mb-8 md:w-auto lg:mt-0 md:order-2 lg:order-3'>
        <ul className='large flex flex-row justify-evenly items-center md:flex-col md:space-y-8 md:justify-center md:items-start'>
          <li className={`${isHovered ? 'hovered' : ''} underline hover:no-underline`} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
            <FontAwesomeIcon className='ml-2 footer-icon opacity-0 transition-opacity' icon={faChevronLeft} />
            <NavLink className='footer-about-us-link' to='/about-us'>درباره ما</NavLink>
          </li>
          <li className={`${isHovered ? 'hovered' : ''} underline hover:no-underline`} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
            <FontAwesomeIcon className='ml-2 footer-icon opacity-0 transition-opacity' icon={faChevronLeft} />
            <NavLink className='footer-products-link' to='/'>کتاب‌ها</NavLink>
          </li>
          <li className={`${isHovered ? 'hovered' : ''} underline hover:no-underline`} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
            <FontAwesomeIcon className='ml-2 footer-icon opacity-0 transition-opacity' icon={faChevronLeft} />
            <NavLink className='footer-home-link' to='/'>خانه</NavLink>
          </li>
        </ul>
      </section>
    </footer>
  );
}

export default Footer;
