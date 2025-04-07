import './App.scss';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SharedLayout from './pages/SharedLayout';
import NotFound from './pages/404';
import AboutUs from './pages/AboutUs';
import Cart from './pages/Cart';
import Library from './pages/Library';
import ChangePWD from './pages/ChangePWD';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import ProductPage from './pages/ProductPage';
import ProductsPage from './pages/ProductsPage';
import Search from './pages/Search';
import Filters from './pages/Filters';
import PrivateRoute from './pages/PrivateRoute';
import ProtectedRoute from './pages/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Error from "./components/Error";
import { fetchCurrentCart } from './store/cart-slice';
import { useSelector } from 'react-redux';
import { useFetch } from './hooks/useFetch';
import { decryption, encryption } from './token/security';
import { useDispatch } from 'react-redux';
import { userActions } from './store/user-slice';
import { useEffect, useState } from 'react';
import { secretKeys } from './conf/token';
import { MainLoading } from './components/Loading';
import { ToastContainer } from 'react-toastify';
import PaymentResult from './pages/PaymentResult';

function App() {
  const dispatch = useDispatch();
  const { data, loading, error, refetch } = useFetch({ url: '/users/current-user', headers: { Authorization: `Bearer ${decryption(secretKeys.jwtToken, 'jt')}` } });
  const { id, firstName, lastName, mobileNumber, role, imgUrl } = data.data;
  const auth = useSelector(state => state.currentUser.isAuthenticated);
  const userid = useSelector(state => state.currentUser.id);
  const { status } = useSelector(state => state.cart);
  const [isAuthenticated, setIsAuthenticated] = useState('unauthorized');

  useEffect(() => {
    // Trigger a refetch when auth changes
    refetch();
  }, [auth]);

  useEffect(() => {
    const { responseStatus } = data;
    if (responseStatus !== 0) {
      if (responseStatus === 200) {
        setIsAuthenticated('authorized');
        dispatch(userActions.getCurrentUser({ id, firstName, lastName, mobileNumber, role, imgUrl }));
      } else {
        setIsAuthenticated('unauthorized');
        encryption(secretKeys.latestCartTrackingCode, 'lctc', '');
        encryption(secretKeys.userMobileNumber, 'umn', '');
        encryption(secretKeys.jwtToken, 'jt', '');
      }
    }
  }, [data, id, firstName, lastName, mobileNumber, role, imgUrl, dispatch]);

  useEffect(() => {
    if (status === 'idle' && userid) dispatch(fetchCurrentCart({ userid, headers: { Authorization: `Bearer ${decryption(secretKeys.jwtToken, 'jt')}` } }));
  }, [status, dispatch, userid]);

  if (loading || status === 'loading') return <MainLoading loader={loading || status === 'loading'} />
  if ((id === undefined && isAuthenticated === 'authorized') || (error && (data.message === "Network Error" || data.message === "Internet Disconnected Error"))) return <Error message={'خطا در برقراری ارتباط با سرور'} />
  return (
    <main className={`bookshop-app ${decryption(secretKeys.darkMode, 'dm') === 'true' ? 'dark' : 'light'}`}>
      <div className='app dark:bg-zinc-800 dark:text-white'>
        <ToastContainer pauseOnHover={false} pauseOnFocusLoss={false} />
        <Router>
          <Routes>
            <Route path='/' element={<SharedLayout />}>
              {/* Public routes */}
              <Route index element={<Home />} />
              <Route path='/search' element={<Search />} />
              <Route path='/filters' element={<Filters />} />
              <Route path='/products' element={<ProductsPage />} />
              <Route path='/products/:productId' element={<ProductPage />} />
              <Route path='/about-us' element={<AboutUs />} />
              {/* Private routes */}
              <Route
                path='/dashboard'
                element={
                  <PrivateRoute isAuthenticated={isAuthenticated}>
                    <Dashboard />
                  </PrivateRoute>
                }
              />
              <Route
                path='/cart'
                element={
                  <PrivateRoute isAuthenticated={isAuthenticated}>
                    <Cart />
                  </PrivateRoute>
                }
              />
              <Route
                path='/payment-result'
                element={
                  <PrivateRoute isAuthenticated={isAuthenticated}>
                    <PaymentResult />
                  </PrivateRoute>
                }
              />
              <Route
                path='/library'
                element={
                  <PrivateRoute isAuthenticated={isAuthenticated}>
                    <Library />
                  </PrivateRoute>
                }
              />
              <Route
                path='/change-password'
                element={
                  <PrivateRoute isAuthenticated={isAuthenticated}>
                    <ChangePWD />
                  </PrivateRoute>
                }
              />
            </Route>
            {/* Protected routes */}
            <Route
              path='/register'
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <Register />
                </ProtectedRoute>
              }
            />
            <Route
              path='/login'
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <Login />
                </ProtectedRoute>
              }
            />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </Router>
      </div>
    </main>
  );
}

export default App;
