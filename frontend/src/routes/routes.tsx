import App from '@/App';
import ErrorPage from '@/components/pages/ErrorPage/Errorpage';
import Home from '@/components/pages/Home/Home';

const routes = [
  {
    path: '/',
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
    ],
  },
];

export default routes;
