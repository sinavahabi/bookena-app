import './Header.scss';
import SearchBar from './SearchBar';
import { NavLink, useNavigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { filterActions } from '../store/filter-slice';
import { useFetch } from '../hooks/useFetch';
import { decryption, encryption } from '../token/security';
import { userActions } from '../store/user-slice';
import { CircularLoading } from './Loading';
import HouseRoundedIcon from '@mui/icons-material/HouseRounded';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import SortRoundedIcon from '@mui/icons-material/SortRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import LocalMallRoundedIcon from '@mui/icons-material/LocalMallRounded';
import ViewTimelineRoundedIcon from '@mui/icons-material/ViewTimelineRounded';
import ExitToAppRoundedIcon from '@mui/icons-material/ExitToAppRounded';
import HowToRegRoundedIcon from '@mui/icons-material/HowToRegRounded';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import { secretKeys } from '../conf/token';
import { toast } from 'react-toastify';
import { translateWordsToEn } from '../functions/translator';
import Sidebar from "./Sidebar.jsx";
import * as React from "react";

function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentCartItems = useSelector(state => state.cart.cartItems);
  const isUserLoggedIn = useSelector(state => state.currentUser.isAuthenticated);
  const currentUser = useSelector(state => state.currentUser);
  const userInfoRef = useRef(null);
  const [userLabelWidth, setUserLabelWidth] = useState(144);
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [sendRequest, setSendRequest] = useState(false);
  const { data, loading } = useFetch({ url: "/users/logout", method: "POST", params: {}, headers: { Authorization: `Bearer ${decryption(secretKeys.jwtToken, 'jt')}` }, sendRequest });
  const [showSidebar, setShowSidebar] = useState(false);
  const toggleDrawer = (newOpen) => () => setShowSidebar(newOpen);

  useEffect(() => {
    const handleCheckbox = () => {
      setSelectedFilter(null);
    };

    window.addEventListener('popstate', handleCheckbox);

    return () => {
      window.removeEventListener('popstate', handleCheckbox);
    };
  }, []);

  const handleFilterChange = (filter) => {
    setSelectedFilter(filter === selectedFilter ? navigate('/') : filter);
    encryption(secretKeys.savedFilter, 'sf', filter);
  };

  const filters = [
    { label: 'رمان', action: filterActions.romance },
    { label: 'علمی', action: filterActions.science },
    { label: 'خودسازی', action: filterActions.selfDevelopment }
  ];

  // Create a function to handle user logout
  const logOut = () => setSendRequest(true);

  useEffect(() => {
    const { responseStatus } = data;

    if (responseStatus !== 0) {
      if (data.responseStatus === 200) {
        toast.success("خروج موفقیت آمیز بود", { position: 'bottom-center', autoClose: 2000 });
        setTimeout(() => {
          dispatch(userActions.loggedOut());
          encryption(secretKeys.latestCartTrackingCode, 'lctc', '');
          encryption(secretKeys.userMobileNumber, 'umn', '');
          encryption(secretKeys.jwtToken, 'jt', '');
          navigate('/');
        }, 2500);
      } else {
        toast.error("عملیات با خطا مواجه شد", { position: 'bottom-center', autoClose: 2000 });
      }
    }

  }, [data, dispatch, navigate]);

  return (
    <header className='mb-6 shadow-2xl shadow-zinc-400 dark:shadow-lg dark:shadow-zinc-800 sticky dark:bg-zinc-900 bg-slate-50 top-0 z-20'>
      <nav className='navbar flex justify-between items-center medium'>
        {/* Larger screen sizes navbar view */}
        <ul className='lg:flex justify-center items-center hidden'>
          <li>
            <NavLink to='/' className='btn hover:btn-dark focus:ring-0 focus:ring-offset-0 rounded-none'>
              خانه<HouseRoundedIcon className='mr-1 smaller' />
            </NavLink>
          </li>
          <li>
            <NavLink to='/about-us' className='btn hover:btn-dark focus:ring-0 focus:ring-offset-0 rounded-none'>
              درباره ما<PeopleRoundedIcon className='mr-1 smaller' />
            </NavLink>
          </li>
          <li>
            <div className="dropdown relative inline-block">
              <button type='button' className='btn hover:btn-dark focus:ring-0 focus:ring-offset-0 rounded-none dropdown-btn'>
                دسته‌بندی‌ها<SortRoundedIcon className='mr-1 smaller' />
              </button>
              <ul className='dropdown-list absolute z-10 hidden dark:shadow-lg dark:shadow-zinc-700 dark:bg-zinc-800 bg-slate-50 shadow-2xl shadow-zinc-400 rounded-b-md'>
                {filters.map((filter, index) => (
                  <li key={index} className='dropdown-item flex justify-start items-center'>
                    <label className='cursor-pointer small ml-1' htmlFor={translateWordsToEn(filter.label)}>
                      {filter.label}
                    </label>
                    <input
                      onClick={() => {
                        navigate('/filters');
                        dispatch(filter.action());
                      }}
                      onChange={() => handleFilterChange(filter.label)}
                      type="checkbox"
                      name={translateWordsToEn(filter.label)}
                      id={translateWordsToEn(filter.label)}
                      checked={selectedFilter === filter.label}
                      className='cursor-pointer w-4 h-4 accent-teal-600 hover:accent-teal-500 rounded'
                    />
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>
        {isUserLoggedIn ? <ul className='lg:flex justify-center items-center hidden'>
          <li className='user-profile text-center' ref={userInfoRef} style={{ minWidth: 144 }}>
            <button
              className='btn hover:btn-dark focus:ring-0 focus:ring-offset-0 rounded-none'
              onMouseOver={() => setUserLabelWidth(userInfoRef.current?.clientWidth)}
            >
              {loading ? <CircularLoading isDark /> : `${currentUser.firstName} ${currentUser.lastName || ''}`}
            </button>
            <div className='user-profile-info hidden'>
              <section className='relative'>
                <div
                  className='absolute dark:shadow-lg dark:shadow-zinc-700 dark:bg-zinc-800 top-0 -right-12 z-20 min-w-250 min-h-100 w-1/4 h-max bg-white shadow-2xl shadow-zinc-500 rounded-md'
                  style={{ width: userLabelWidth + 100, minWidth: 244 }}
                >
                  <ul className='flex justify-center items-center flex-wrap'>
                    <li className='dropdown-item w-full text-center h-12'>
                      <NavLink to='/dashboard' className='profile-link btn focus:ring-0 focus:ring-offset-0'>
                        پروفایل کاربر<PersonRoundedIcon className='medium mr-1' />
                      </NavLink>
                    </li>
                    <li className='dropdown-item w-full text-center h-12'>
                      <NavLink to='/cart' className='cart-link relative btn focus:ring-0 focus:ring-offset-0'>
                        سبد خرید<LocalMallRoundedIcon className='medium mr-1' />
                        {currentCartItems.quantity
                          ? (
                            <span className="absolute flex h-5 w-5 cart-ping">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                              <span className="absolute inline-flex rounded-full h-5 w-5 bg-red-500 text-white font-bold justify-center items-center cart-ping-font-size">{currentCartItems.quantity}</span>
                            </span>
                          )
                          : null}
                      </NavLink>
                    </li>
                    <li className='dropdown-item w-full text-center h-12'>
                      <NavLink to='/library' className='cart-link btn focus:ring-0 focus:ring-offset-0'>
                        کتابخانه<ViewTimelineRoundedIcon className='medium mr-1' />
                      </NavLink>
                    </li>
                    <li className='dropdown-item w-full text-center h-14'>
                      <button type='button' className='btn focus:ring-0 focus:ring-offset-0' onClick={logOut}>
                        خروج از حساب<ExitToAppRoundedIcon className='small mr-1' />
                      </button>
                    </li>
                  </ul>
                </div>
              </section>
            </div>
          </li>
        </ul> :
          <ul className='lg:flex justify-center items-center hidden'>
            <li>
              <NavLink to='/register' className='btn hover:btn-dark focus:ring-0 focus:ring-offset-0 rounded-none'>
                ثبت نام<HowToRegRoundedIcon className='mr-1 smaller' />
              </NavLink>
            </li>
            <li>
              <NavLink to='/login' className='btn hover:btn-dark focus:ring-0 focus:ring-offset-0 rounded-none'>
                ورود<LoginRoundedIcon className='mr-1 smaller' />
              </NavLink>
            </li>
          </ul>}
        <button
            className={`flex justify-center items-center lg:hidden p-2 hover:cursor-pointer transition-all ${showSidebar ? 'menu-is-open' : ''}`}
            onClick={() => setShowSidebar(prevState => !prevState)}
        >
          <MenuRoundedIcon />
        </button>
        <SearchBar />
        <Sidebar showSidebar={showSidebar} toggleDrawer={toggleDrawer} />
      </nav>
    </header>
  );
}

export default Header;
