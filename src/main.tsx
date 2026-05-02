import React from 'react';
import ReactDOM from 'react-dom/client';
import { MDXProvider } from '@mdx-js/react';
import { BrowserRouter } from 'react-router-dom';

import App from './App';
import { mdxComponents } from './components/mdx-components';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MDXProvider components={mdxComponents}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MDXProvider>
  </React.StrictMode>,
);

