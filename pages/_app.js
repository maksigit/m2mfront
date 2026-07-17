import React from 'react';
import Router from 'next/router';
import App from 'next/app'
import NProgress from 'nprogress'
import {wrapper} from "../store";
import '../styles/all.scss'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import '@fortawesome/fontawesome-free/css/all.css'
import 'nprogress/nprogress.css';
import '../translations/i18n'

Router.events.on('routeChangeStart', () => NProgress.start()); Router.events.on('routeChangeComplete', () => NProgress.done()); Router.events.on('routeChangeError', () => NProgress.done());

function MyApp({Component, pageProps}) {

    return <div>
        <Component {...pageProps} />
    </div>
}

MyApp.getInitialProps = async (appContext) => {
    const appProps = await App.getInitialProps(appContext);
    return {...appProps};
};

export default wrapper.withRedux(MyApp)
