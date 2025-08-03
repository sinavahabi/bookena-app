import {NavLink, useNavigate} from "react-router-dom";
import HouseRoundedIcon from "@mui/icons-material/HouseRounded";
import PeopleRoundedIcon from "@mui/icons-material/PeopleRounded";
import {CircularLoading} from "./Loading.jsx";
import LocalMallRoundedIcon from "@mui/icons-material/LocalMallRounded";
import ViewTimelineRoundedIcon from "@mui/icons-material/ViewTimelineRounded";
import LoginRoundedIcon from "@mui/icons-material/LoginRounded";
import {useDispatch, useSelector} from "react-redux";
import {useEffect, useRef, useState} from "react";
import {useFetch} from "../hooks/useFetch.jsx";
import {decryption, encryption} from "../token/security.js";
import {secretKeys} from "../conf/token.js";
import {filterActions} from "../store/filter-slice.js";
import {toast} from "react-toastify";
import {userActions} from "../store/user-slice.js";
import {translateWordsToEn} from "../functions/translator.js";
import SortRoundedIcon from "@mui/icons-material/SortRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import ExitToAppRoundedIcon from "@mui/icons-material/ExitToAppRounded";
import HowToRegRoundedIcon from "@mui/icons-material/HowToRegRounded";

export default function SidebarMenu({toggleDrawer}) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentCartItems = useSelector(state => state.cart.cartItems);
  const isUserLoggedIn = useSelector(state => state.currentUser.isAuthenticated);
  const currentUser = useSelector(state => state.currentUser);
  const userInfoRef = useRef(null);
  const [userLabelWidth, setUserLabelWidth] = useState(144);
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [sendRequest, setSendRequest] = useState(false);
  const {data, loading} = useFetch({
    url: "/users/logout",
    method: "POST",
    params: {},
    headers: {Authorization: `Bearer ${decryption(secretKeys.jwtToken, 'jt')}`},
    sendRequest
  });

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
    {label: 'رمان', action: filterActions.romance},
    {label: 'علمی', action: filterActions.science},
    {label: 'خودسازی', action: filterActions.selfDevelopment}
  ];

  // Create a function to handle user logout
  const logOut = () => setSendRequest(true);

  useEffect(() => {
    const {responseStatus} = data;

    if (responseStatus !== 0) {
      if (data.responseStatus === 200) {
        toast.success("خروج موفقیت آمیز بود", {position: 'bottom-center', autoClose: 2000});
        setTimeout(() => {
          dispatch(userActions.loggedOut());
          encryption(secretKeys.latestCartTrackingCode, 'lctc', '');
          encryption(secretKeys.userMobileNumber, 'umn', '');
          encryption(secretKeys.jwtToken, 'jt', '');
          navigate('/');
        }, 2500);
      } else {
        toast.error("عملیات با خطا مواجه شد", {position: 'bottom-center', autoClose: 2000});
      }
    }

  }, [data, dispatch, navigate]);

  const localValue = decryption(secretKeys.darkMode, 'dm');
  const [isDarkMode, setDarkMode] = useState(false);
  useEffect(() => {
    if (localValue === 'true') {
      setDarkMode(true);
      return;
    }
    setDarkMode(false);
  }, [localValue])

  return (
    <nav className={`navbar w-full flex flex-col justify-between items-center medium min-h-60 p-4 ${isDarkMode ? 'shadow-zinc-800 sticky bg-zinc-900 text-slate-100' : ''}`}>
      {/* Smaller screen sizes navbar view */}
      <ul className='w-full justify-between gap-3 items-center flex lg:flex-col flex-col-reverse'>
        <li className="w-full text-center" onClick={toggleDrawer(false)}>
          <NavLink to='/' className='block w-full btn hover:btn-dark focus:ring-0 focus:ring-offset-0 rounded-none'>
            خانه<HouseRoundedIcon className='mr-1 smaller'/>
          </NavLink>
        </li>
        <li className="w-full text-center" onClick={toggleDrawer(false)}>
          <NavLink to='/about-us'
                   className='block w-full btn hover:btn-dark focus:ring-0 focus:ring-offset-0 rounded-none'>
            درباره ما<PeopleRoundedIcon className='mr-1 smaller'/>
          </NavLink>
        </li>
        <li className="w-full text-center">
          <div className="dropdown relative inline-block w-full">
            <button
              type='button'
              className='w-full btn hover:btn-dark focus:ring-0 focus:ring-offset-0 rounded-none dropdown-btn'
            >
              دسته‌بندی‌ها<SortRoundedIcon className='mr-1 smaller'/>
            </button>
            <ul
              className={`dropdown-list absolute z-10 hidden dark:shadow-lg dark:shadow-zinc-700 dark:bg-zinc-800 bg-slate-50 shadow-2xl shadow-zinc-400 rounded-b-md ${isDarkMode ? 'shadow-zinc-800 sticky bg-zinc-900 text-white' : ''}`}>
              {filters.map((filter, index) => (
                <li key={index} className='dropdown-item flex justify-start items-center' onClick={toggleDrawer(false)}>
                  <label className='cursor-pointer small ml-1'
                         htmlFor={translateWordsToEn(filter.label)}>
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
        {isUserLoggedIn ? (
            <li className='w-full user-profile text-center' ref={userInfoRef} style={{minWidth: 144}}>
              <button
                className='w-full btn hover:btn-dark focus:ring-0 focus:ring-offset-0 rounded-none'
                onMouseOver={() => setUserLabelWidth(userInfoRef.current?.clientWidth)}
              >
                {loading ? <CircularLoading isDark/> : `${currentUser.firstName} ${currentUser.lastName || ''}`}
              </button>
              <div className='user-profile-info hidden'>
                <section className='relative'>
                  <div
                    className='absolute dark:shadow-lg dark:shadow-zinc-700 dark:bg-zinc-800 top-0 -right-12 z-20 min-w-250 min-h-100 w-1/4 h-max bg-white shadow-2xl shadow-zinc-500 rounded-md'
                    style={{width: userLabelWidth + 100, minWidth: 244}}
                  >
                    <ul className={`flex justify-center items-center flex-wrap ${isDarkMode ? 'shadow-zinc-800 sticky bg-zinc-900 text-white' : ''}`}>
                      <li onClick={toggleDrawer(false)} className='dropdown-item w-full text-center h-12'>
                        <NavLink to='/dashboard'
                                 className='block w-full profile-link btn focus:ring-0 focus:ring-offset-0'>
                          پروفایل کاربر<PersonRoundedIcon className='medium mr-1'/>
                        </NavLink>
                      </li>
                      <li onClick={toggleDrawer(false)} className='dropdown-item w-full text-center h-12'>
                        <NavLink to='/cart'
                                 className='block w-full cart-link relative btn focus:ring-0 focus:ring-offset-0'>
                          سبد خرید<LocalMallRoundedIcon className='medium mr-1'/>
                          {currentCartItems.quantity
                            ? (
                              <span className="absolute flex h-5 w-5 cart-ping">
                              <span
                                className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                              <span
                                className="absolute inline-flex rounded-full h-5 w-5 bg-red-500 text-white font-bold justify-center items-center cart-ping-font-size">{currentCartItems.quantity}</span>
                            </span>
                            )
                            : null}
                        </NavLink>
                      </li>
                      <li onClick={toggleDrawer(false)} className='dropdown-item w-full text-center h-12'>
                        <NavLink to='/library'
                                 className='block w-full cart-link btn focus:ring-0 focus:ring-offset-0'>
                          کتابخانه<ViewTimelineRoundedIcon className='medium mr-1'/>
                        </NavLink>
                      </li>
                      <li onClick={toggleDrawer(false)} className='dropdown-item w-full text-center h-14'>
                        <button type='button' className='btn focus:ring-0 focus:ring-offset-0'
                                onClick={logOut}>
                          خروج از حساب<ExitToAppRoundedIcon className='small mr-1'/>
                        </button>
                      </li>
                    </ul>
                  </div>
                </section>
              </div>
            </li>
          ) :
          (
            <>
              <li className={"w-full text-center"} onClick={toggleDrawer(false)}>
                <NavLink to='/register'
                         className='block w-full btn hover:btn-dark focus:ring-0 focus:ring-offset-0 rounded-none'>
                  ثبت نام<HowToRegRoundedIcon className='mr-1 smaller'/>
                </NavLink>
              </li>
              <li className="w-full text-center" onClick={toggleDrawer(false)}>
                <NavLink to='/login'
                         className='block w-full btn hover:btn-dark focus:ring-0 focus:ring-offset-0 rounded-none'>
                  ورود<LoginRoundedIcon className='mr-1 smaller'/>
                </NavLink>
              </li>
            </>
          )}
      </ul>
    </nav>
  );
}
