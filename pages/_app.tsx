import "../styles/globals.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { Provider } from "react-redux";
import store from "../store/index";
import { AppProps } from "next/app";
import { SessionProvider } from "next-auth/react";
import Head from "next/head";
import { CustomThemeProvider } from "../contexts/ThemeContext";

function MyApp({ Component, pageProps }: AppProps) {
  // MOCK SESSION
  const mockSession = {
    user: {
      name: "Test User",
      email: "test@example.com",
      image: "https://via.placeholder.com/150",
      id: "1800760308",
      token: "mock-token-123",
      fname: "Test",
      lname: "User",
    },
    expires: "2050-01-01T00:00:00.000Z",
  };

  return (
    <SessionProvider session={pageProps?.session || mockSession}>
      <Provider store={store}>
        <CustomThemeProvider>
          <Head>
            <title>CheatDetector</title>
            <meta name="author" content="Prathamesh Mutkure" />
          </Head>
          <Component {...pageProps} />
          <ToastContainer position="bottom-center" />
        </CustomThemeProvider>
      </Provider>
    </SessionProvider>
  );
}

export default MyApp;
