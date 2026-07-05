
import '@/src/styles/globals.css';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';

export default function App({ Component, pageProps }) {
  return <GluestackUIProvider mode="light">
        <Component {...pageProps} />
      </GluestackUIProvider>;
}
