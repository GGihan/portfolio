import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import '@mantine/core/styles.layer.css';
import '@mantine/carousel/styles.layer.css';
import { createBrowserRouter, RouterProvider } from 'react-router';
import routes from './routes/routes';
import { MantineProvider } from '@mantine/core';
import { resolver, theme } from './themes/mantine.theme';

const router = createBrowserRouter(routes);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MantineProvider
      theme={theme}
      cssVariablesResolver={resolver}
      defaultColorScheme="auto"
    >
      <RouterProvider router={router} />
    </MantineProvider>
  </StrictMode>,
);
