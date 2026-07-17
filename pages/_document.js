import Document, {Html, Head, Main, NextScript} from "next/document";

class MyDocument extends Document {

    render() {
        return (
            <Html prefix="og: http://ogp.me/ns#">
                <Head>
                    <script async src={`https://www.googletagmanager.com/gtag/js?id=UA-87180454-3`}/>
                    <script dangerouslySetInnerHTML={{
                        __html: `window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());

                        gtag('config', 'UA-87180454-3');
                        `
                    }}>
                    </script>
                </Head>
                <body>
                <Main/>
                <NextScript/>
                </body>
            </Html>
        )
    }
}

export default MyDocument