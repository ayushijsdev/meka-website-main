import 'styles/main.scss';
import Layout from 'LayoutContext/Layout';

function MyApp({ Component, pageProps }) {
  return (
    <>
      <meta
        name='format-detection'
        content='telephone=no'
      />

      <Layout>
        <Component {...pageProps} />
      </Layout>
    </>
  );
}

export default MyApp;
