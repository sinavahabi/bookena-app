import './Dashboard.scss';
import { useDispatch, useSelector } from 'react-redux';
import { useFetch } from '../hooks/useFetch';
import profilePicture from '../assets/images/user-profile.png';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { useForm } from '../hooks/useForm';
import { decryption, encryption } from '../token/security';
import { conf } from '../conf/config';
import { secretKeys } from '../conf/token';
import EditIcon from '@mui/icons-material/Edit';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import PowerSettingsNewIcon from '@mui/icons-material/PowerSettingsNew';
import { toast } from 'react-toastify';
import { userActions } from '../store/user-slice';
import { CircularLoading } from '../components/Loading';

function Dashboard() {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const profileImageRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [readOnly, setReadOnly] = useState(true);
  const [params, setParams] = useState({
    file: null,
    username: null
  });
  const [usernameParams, setUsernameParams] = useState({
    userId: null,
    mobileNumber: null
  });
  const [sendRequest, setSendRequest] = useState(false);
  const [sendLogoutRequest, setSendLogoutRequest] = useState(false);
  const [sendUsernameUpdateRequest, setSendUsernameUpdateRequest] = useState(false);
  const currentUser = useSelector(state => state.currentUser);
  // const { data, loading, error } = useFetch({ url: '/users/update', headers: { Authorization: `Bearer ${decryption(secretKeys.jwtToken, 'jt')}` }, sendRequest });
  const { data, loading, error } = useFetch({ url: '/users/upload-profile-image', method: 'POST', headers: { Authorization: `Bearer ${decryption(secretKeys.jwtToken, 'jt')}` }, sendRequest, params })
  const { data: updateUsernameData, loading: updateUsernameLoading } = useFetch({ url: '/users/update', method: 'PUT', headers: { Authorization: `Bearer ${decryption(secretKeys.jwtToken, 'jt')}` }, sendRequest: sendUsernameUpdateRequest, params: usernameParams })
  const { data: logOutResult, loading: logOutLoading } = useFetch({ url: "/users/logout", method: "POST", headers: { Authorization: `Bearer ${decryption(secretKeys.jwtToken, 'jt')}` }, sendRequest: sendLogoutRequest });
  const { form, formValidation } = useForm();

  // Create a function to handle user phone number submit
  const submitHandler = (event) => {
    event.preventDefault();
    setReadOnly(prevState => !prevState);

    if (!readOnly) {
      setUsernameParams({
        userId: currentUser.id,
        mobileNumber: inputRef.current.value
      });
      setSendUsernameUpdateRequest(true);
    }
  };

  // Create a function to handle user image profile submit
  const uploadHandler = (event) => {
    event.preventDefault();
    if (selectedFile) {
      const formData = new FormData();
      formData.append('username', currentUser.mobileNumber);
      formData.append('file', selectedFile);
      setParams(formData);
      setSendRequest(true);
    }
  };

  useEffect(() => {
    const { responseStatus } = data;
    // Handle user image upload responses
    if (responseStatus !== 0) {
      if (responseStatus === 200) {
        setSelectedFile(null);
        toast.success('آپلود با موفقیت انجام شد', { position: 'top-right', className: 'sahel', autoClose: 2000 });
        setTimeout(() => window.location.reload(), 2000);
      } else if (responseStatus === 400) {
        if (error && data.message.includes('File format not allowed!')) toast.error('فرمت فایل صحیح نیست!', { position: 'top-right', className: 'sahel', autoClose: 2000 });
        if (error && data.message.includes('Image size exceeds 3MB limit!')) toast.error('حداکثر حجم مجاز 3MB می‌باشد', { position: 'top-right', className: 'sahel', autoClose: 2000 });
      } else {
        toast.error('عملیات با خطا موجه شد!', { position: 'top-right', className: 'sahel', autoClose: 2000 });
      }
      setSendRequest(false);
    }
  }, [data, loading, error, dispatch]);

  useEffect(() => {
    const { responseStatus: updateUsernameResponseStatus } = updateUsernameData;
    // Handle user mobile number update responses
    if (updateUsernameResponseStatus !== 0) {
      if (updateUsernameResponseStatus === 200) {
        toast.success('شماره با موفقیت تغییر کرد', { position: 'top-right', className: 'sahel', autoClose: 2000 });
        toast.info('جهت استفاده دوباره از سامانه باید مجدد وارد حساب کاربری خود شوید', { position: 'top-right', className: 'sahel', autoClose: 3000, closeButton: false });

        setTimeout(() => {
          dispatch(userActions.loggedOut());
          encryption(secretKeys.latestCartTrackingCode, 'lctc', '');
          encryption(secretKeys.userMobileNumber, 'umn', '');
          encryption(secretKeys.jwtToken, 'jt', '');
        }, 2500);
      } else if (updateUsernameResponseStatus === 409) {
        setSendUsernameUpdateRequest(false);
        toast.error('کاربر با این شماره قبلا ثبت شده است', { position: 'top-right', className: 'sahel', autoClose: 3000 });
      } else {
        setSendUsernameUpdateRequest(false);
        toast.error('عملیات با خطا موجه شد!', { position: 'top-right', className: 'sahel', autoClose: 2000 });
      }
    }
  }, [updateUsernameData, dispatch, navigate]);


  // Create a function to handle user logout
  const logOut = () => setSendLogoutRequest(true);

  useEffect(() => {
    const { responseStatus: logOutResultResponseStatus } = logOutResult;

    if (logOutResultResponseStatus !== 0) {
      if (logOutResultResponseStatus === 200) {
        toast.success("خروج موفقیت آمیز بود", { position: 'bottom-center', autoClose: 2000 });
        setTimeout(() => {
          dispatch(userActions.loggedOut());
          encryption(secretKeys.userMobileNumber, 'umn', '');
          encryption(secretKeys.jwtToken, 'jt', '');
          navigate('/');
        }, 2500);
      } else {
        toast.error("عملیات با خطا مواجه شد", { position: 'bottom-center', autoClose: 2000 });
      }
    }
  }, [logOutResult, dispatch, navigate]);

  return (
    <main className={`main larger`}>
      <section className='profile-card grid w-4/5 mx-auto justify-items-center gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-3'>
        <div className='grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-1 col-span-1 md:col-span-2 xl:col-span-1 justify-items-start p-3 border-4 rounded-md w-full xl:min-w-80 xl:w-full min-h-500 md:min-h-400 xl:min-h-600'>
          <div className='justify-self-center row-span-1 col-span-1 md:col-start-2 md:col-end-2 xl:col-span-1 md:row-span-6 xl:row-span-1 self-center xl:self-auto md:w-72 md:h-72 w-52 h-52 rounded-full'>
            <form onSubmit={uploadHandler}>
              <label htmlFor="profileImageURL" className='hover:cursor-pointer'>
                <img
                  className='md:w-72 md:h-72 w-52 h-52 rounded-full'
                  src={currentUser.imgUrl ? `${conf.baseWebServicePath}/${currentUser.imgUrl}` : profilePicture}
                  alt="profile-pic"
                />
              </label>
              <input
                hidden
                ref={profileImageRef}
                type="file"
                name="profileImageURL"
                id="profileImageURL"
                onChange={(e) => setSelectedFile(e.target.files[0])}
              />
              <div className="relative w-full flex justify-center items-center">
                <button className={`btn btn-primary absolute bottom-28 small z-50 w-1/2 ${selectedFile && !loading ? 'block' : 'hidden'}`} type="submit">آپلود</button>
                {loading && <div className='lg:text-lg md:text-base xs:text-sm text-xs text-slate-500 p-3'>در حال آپلود...</div>}
              </div>
            </form>
          </div>
          <div className='flex justify-center items-center'>
            <span className='medium font-semibold ml-1'>نام: </span>
            <div className='small'>{currentUser.firstName}</div>
          </div>
          <div className='flex justify-center items-center'>
            <span className='medium font-semibold ml-1'>نام خانوادگی: </span>
            <div className='small'>{currentUser.lastName}</div>
          </div>
          <form onSubmit={submitHandler} className='flex justify-center items-center'>
            <span className='medium font-semibold ml-1'>موبایل: </span>
            <input
              dir='ltr'
              name='phone'
              id='phone'
              type='text'
              ref={inputRef}
              readOnly={readOnly}
              className='small input mt-1 px-2 md:w-32 w-24 text-center outline-none read-only:border-none border-b-2 border-blue-400'
              defaultValue={currentUser.mobileNumber}
              onChange={() => formValidation(inputRef)}
            />
            <span className={`small font-semibold ml-1 text-sky-500`}>98+</span>
            <button
              type="submit"
              className={`medium rounded-md hover:text-green-400 ${form[2].errStatus ? 'opacity-50 cursor-not-allowed' : 'opacity-100 cursor-pointer'} ${updateUsernameLoading ? 'bg-gray-700 opacity-50 cursor-not-allowed p-1' : ''}`}
              disabled={form[2].errStatus || updateUsernameLoading}
            >
              {updateUsernameLoading
                ? (<svg className="spinner" viewBox="0 0 50 50">
                  <circle className="path" cx="25" cy="25" r="20" fill="none" strokeWidth="5"></circle>
                </svg>)
                : readOnly
                  ? (<EditIcon className='medium' />)
                  : (<CheckCircleOutlineIcon className='medium' />)}
            </button>
          </form>
          {form[2].errStatus ? <div className='text-red-400 mt-3 text-center smaller flex justify-center items-center flex-wrap'>{form[2].errorMessage}</div> : null}
          <div className="flex justify-center items-center hover:text-blue-400 cursor-pointer">
            <Link to='/change-password' state={{ previousPath: location.pathname }} className="small">ویرایش رمز عبور</Link>
            <EditIcon className='small mr-1' />
          </div>
          <div className="flex justify-center items-center hover:text-blue-400 cursor-pointer">
            {logOutLoading
              ? (
                <CircularLoading isDark />
              ) : (
                <>
                  <button onClick={logOut} className="small">خروج</button>
                  <PowerSettingsNewIcon className='small mr-1' />
                </>
              )}
          </div>
        </div>
        <Link to='/library' className='dashboard-menu-images library-menu flex justify-center items-center border-4 rounded-md w-full xl:min-w-80 xl:w-full min-h-500 lg:min-h-600'>
          <div className='library-text opacity-0 relative z-10 dark:bg-zinc-800 bg-white p-3 medium rounded-md'>کتابخانه</div>
        </Link>
        <Link to='/cart' className='dashboard-menu-images cart-menu flex justify-center items-center border-4 rounded-md w-full xl:min-w-80 xl:w-full min-h-500 lg:min-h-600'>
          <div className='cart-text opacity-0 relative z-10 dark:bg-zinc-800 bg-white p-3 medium rounded-md'>سبد خرید</div>
        </Link>
      </section>
    </main>
  );
}

export default Dashboard;
