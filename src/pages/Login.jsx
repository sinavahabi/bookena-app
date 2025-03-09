import './Login.scss';
import { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useForm } from '../hooks/useForm';
import { decryption, encryption } from '../token/security';
import { useFetch } from '../hooks/useFetch';
import { useDispatch } from 'react-redux';
import { userActions } from '../store/user-slice';
import { secretKeys } from '../conf/token';
import { toast } from 'react-toastify';
import PhoneEnabledRoundedIcon from '@mui/icons-material/PhoneEnabledRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded';
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import { CircularLoading } from '../components/Loading';

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const phoneInput = useRef(null);
  const passwordInput = useRef(null);
  const submitBtn = useRef(null);
  const [formStage, setFormStage] = useState(decryption(secretKeys.userMobileNumber, 'umn')?.length > 0 ? true : false);
  const [passwordView, setPasswordView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [sendRequest, setSendRequest] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [userParams, setUserParams] = useState({
    mobileNumber: '',
    password: ''
  });
  const [isFocused, setIsFocused] = useState({
    phone: false,
    password: false
  });

  const { form, formValidation } = useForm();
  const { data, loading } = useFetch({ url: `/users/${phoneInput?.current?.value?.length === 10 ? phoneInput?.current?.value : decryption(secretKeys.userMobileNumber, 'umn')}`, sendRequest });
  const { data: result, loading: resultLoading } = useFetch({ url: '/users/login', method: 'POST', params: userParams, sendRequest: isSubmitted });
  // Create a function to move each label related to its relevant input smoothly when the input element is focused in
  const inputFocusIn = (inputName) => {
    setIsFocused(prevState => ({
      ...prevState,
      [inputName]: true
    }));
  };

  // Create a function to move each label related to its relevant input smoothly when the input element is focused out
  const inputFocusOut = (inputRef, inputName) => {
    if (inputRef.current.value.length === 0) {
      setIsFocused(prevState => ({
        ...prevState,
        [inputName]: false
      }));
    }
  };

  // Create a function to handle password view by clicking on eye-icon in password input element
  const changeView = () => {
    setPasswordView(prevPasswordView => !prevPasswordView);
  };

  // Create a function to automatically focus on empty phone input element when the "sign-in" page is rendered
  const phoneInputFocus = phoneInput => {
    if (!phoneInput?.current?.value) {
      phoneInput?.current?.focus();
    }
  };

  // Create a function to automatically focus on empty password input element when the "sign-in" page is rendered
  const passwordInputFocus = passwordInput => {
    if (!passwordInput?.current?.value) {
      passwordInput?.current?.focus();
    }
  };

  useEffect(() => {
    phoneInputFocus(phoneInput);
    passwordInputFocus(passwordInput);

    if (!formStage) {
      submitBtn.current.disabled = form[2].isDone ? false : true;
    }
  }, [phoneInput, passwordInput, form, formStage]);

  useEffect(() => {
    const { responseStatus } = data;
    const { responseStatus: resultResponseStatus } = result;
    if (responseStatus !== 0) {
      if (!formStage) {
        // Find current user data if the number existed in current stage (first stage)!
        if (responseStatus === 200) {
          // When a user is found based on inserted phone number
          encryption(secretKeys.userMobileNumber, 'umn', phoneInput?.current?.value);
          if (decryption(secretKeys.userMobileNumber, 'umn').length > 0) setFormStage(true);
        } else if (responseStatus === 404) {
          // When user is not found based on inserted phone number
          toast.error('کاربری با این شماره وجود ندارد!', { position: 'top-right', className: 'sahel', autoClose: 2000 });
          setSendRequest(false);
        } else {
          toast.error('خطایی رخ داده است! درحال حاضر امکان ورود به حساب کاربری خود را ندارید!', { position: 'top-right', className: 'sahel', autoClose: 2000 });
          setSendRequest(false);
        }
      } else {
        if (resultResponseStatus !== 0) {
          if (resultResponseStatus === 200) {
            // When password matches with the inserted phone number
            submitBtn.current.disabled = true;
            toast.success('ورود موفقیت آمیز بود', { position: 'top-right', className: 'sahel', autoClose: 2000 });

            // Redirect to home page after two second delay in successful submission
            setTimeout(() => {
              encryption(secretKeys.jwtToken, 'jt', result.data.token);
              dispatch(userActions.loggedIn());
              navigate("/")
            }, 2500);
          } else if (resultResponseStatus === 401) {
            // When password doesn't match with the inserted phone number
            toast.error('رمز عبور شما صحیح نمی‌باشد!', { position: 'top-right', className: 'sahel', autoClose: 2000 });
            setIsSubmitted(false);
          } else {
            toast.error('خطایی رخ داده است! درحال حاضر امکان ورود به حساب کاربری خود را ندارید!', { position: 'top-right', className: 'sahel', autoClose: 2000 });
            setIsSubmitted(false);
          }
        }
      }
    }
  }, [formStage, data, result, dispatch, navigate]);

  // Create a function to handle form first stage submit process
  const handleStageOne = (event, phoneInput) => {
    event.preventDefault();
    phoneInputFocus(phoneInput);
    if (form[2].isDone) setSendRequest(true);
  };

  // Create a function to handle form second stage submit process
  const handleStageTwo = (event, passwordInput) => {
    event.preventDefault();
    passwordInputFocus(passwordInput);
    if (form[3].isDone) {
      setUserParams({
        mobileNumber: phoneInput.current?.value?.length === 10 ? phoneInput.current.value : decryption(secretKeys.userMobileNumber, 'umn'),
        password: passwordInput.current.value
      });
      setIsSubmitted(true);
    }
  };

  // Create a function to go back to phone number stage
  const backBtn = () => {
    setFormStage(false);
    setSendRequest(false);
    encryption(secretKeys.userMobileNumber, 'umn', '');
  };

  return (
    <main className='h-screen lg:w-96 md:w-80 sm:w-72 w-64 mx-auto flex flex-col justify-center items-center flex-wrap'>
      <div className='sign-in w-full'>
        <form onSubmit={(event) => !formStage ? handleStageOne(event, phoneInput) : handleStageTwo(event, passwordInput)}>
          <div className='form-container space-y-5 p-3 border-2 border-gray-400 rounded-md'>
            <div className='larger text-center font-extrabold'>ورود به حساب کاربری</div>
            {!formStage && <div className='phone-container'>
              <div className='relative z-10'>
                <label htmlFor='phone' className={`labels text-slate-600 bg-white absolute smaller dark:bg-zinc-800 dark:text-white lg:p-1 p-0 ${isFocused.phone ? 'focused' : ''}`}>شماره تماس</label>
                <PhoneEnabledRoundedIcon className={`phone-icon text-slate-600 bg-white absolute small dark:bg-zinc-800 dark:text-white p-1 ${isFocused.phone ? 'focused' : ''}`} />
                <span className='absolute text-slate-400 lg:py-3 md:py-2 sm:py-2 pr-1 border-r-gray-400 border-r-2 pre-number small phone-elem'>98+</span>
              </div>
              <input
                className={`input phone-elem block m-auto lg:py-3 lg:pr-3 lg:pl-10 md:py-2 md:pr-2 md:pl-9 sm:py-2 sm:pr-2 sm:pl-9 py-1 pr-1 pl-9 w-5/6 smaller ${form[2].errStatus ? 'border-red-400 focus:border-red-400' : ''}`}
                dir='ltr'
                type='text'
                name='phone'
                id='phone'
                ref={phoneInput}
                onFocus={() => inputFocusIn('phone')}
                onBlur={() => inputFocusOut(phoneInput, 'phone')}
                onChange={() => formValidation(phoneInput)}
              />
              {form[2].errStatus ? <div className='text-red-400 mt-3 text-center smaller flex justify-center items-center flex-wrap'>{form[2].errorMessage}</div> : null}
            </div>}
            {formStage && <div className='password-container'>
              <div className='relative z-10'>
                <label htmlFor='password' className={`labels text-slate-600 bg-white absolute smaller dark:bg-zinc-800 dark:text-white lg:p-1 p-0 ${isFocused.password ? 'focused' : ''}`}>رمز عبور</label>
                <LockRoundedIcon className={`lock-icon text-slate-600 bg-white absolute small dark:bg-zinc-800 dark:text-white p-1 ${isFocused.password ? 'focused' : ''}`} />
              </div>
              <input
                className={`input block m-auto lg:py-3 lg:pr:3 lg:pl-8 md:py-2 md:pr-2 md:pl-7 sm:py-2 sm:pr-2 sm:pl-6 py-1 pr-1 pl-6 w-5/6 smaller ${form[3].errStatus ? 'border-red-400 focus:border-red-400' : ''}`}
                dir='ltr'
                type={passwordView ? 'text' : 'password'}
                name='pass'
                id='password'
                ref={passwordInput}
                onFocus={() => inputFocusIn('password')}
                onBlur={() => inputFocusOut(passwordInput, 'password')}
                onChange={() => formValidation(passwordInput)}
              />
              <div className='relative cursor-pointer' onClick={changeView}>
                {passwordView ? <VisibilityRoundedIcon className='eye-icon text-slate-600 absolute small' /> : <VisibilityOffRoundedIcon className='eye-icon text-slate-600 absolute small' />}
              </div>
              {form[3].errStatus ? <div className='text-red-400 mt-3 text-center smaller flex justify-center items-center flex-wrap'>{form[3].errorMessage}</div> : null}
            </div>}
            <div className='sign-in-btn-container flex justify-center items-center flex-wrap'>
              <button type='submit' disabled={loading || resultLoading} ref={submitBtn} className={`${form[2].isDone || decryption(secretKeys.userMobileNumber, 'umn')?.length > 0 ? 'opacity-100' : 'opacity-60'} disabled:cursor-not-allowed disabled:opacity-60 btn btn-primary smaller w-4/5 flex justify-center items-center`}>
                {
                  formStage
                    ? resultLoading
                      ? <CircularLoading />
                      : 'ورود'
                    : loading
                      ? <CircularLoading />
                      : 'بعدی'
                }
              </button>
            </div>
            {formStage &&
              <>
                <p className='w-4/5 mx-auto flex items-center justify-center dark:bg-zinc-800 dark:text-violet-500 bg-sky-300 text-white px-2 pb-1 pt-3 smaller rounded-md'>
                  <span>شماره تماس</span>
                  <span>:&nbsp;</span>
                  <span>{decryption(secretKeys.userMobileNumber, 'umn')}</span>
                  <span>-</span>
                  <span>98</span>
                  <span>+</span>
                </p>
                <div className="back-btn-container flex flex-wrap justify-around items-center min-w-240">
                  <p className='smaller'>شماره تماس را اشتباه وارد کرده‌اید؟</p>
                  <div className={`${isHovered ? 'hovered' : ''}`} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
                    <button type="button" className='back-btn text-red-600 focus:ring-0 focus:ring-offset-0 smaller' onClick={backBtn}>بازگشت</button>
                    <KeyboardBackspaceIcon className='back-icon mr-1 opacity-0 transition-opacity small text-red-400' />
                  </div>
                </div>
              </>}
            <div className="redirection-btn-container flex flex-wrap justify-around items-center min-w-240">
              <p className='smaller'>هنوز ثبت نام نکرده‌اید؟</p>
              <NavLink to='/register' className='smaller btn text-blue-700 hover:text-blue-400 focus:ring-0 focus:ring-offset-0'>ثبت نام</NavLink>
            </div>
            <div className="redirection-btn-container flex flex-wrap justify-around items-center min-w-240">
              <p className='smaller'>رمز عبور خود را فراموش کردم!</p>
              <NavLink to='/forgot-password' className='smaller btn text-blue-700 hover:text-blue-400 focus:ring-0 focus:ring-offset-0'>بازیابی رمز عبور</NavLink>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}

export default Login;
