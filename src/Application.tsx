import ApplicationRouter from "./ApplicationRouter";
import FloatingMenu from "./components/FloatingMenu";
import { AudioProvider } from "./providers/AudioProvider";
import { ThemeProvider } from "./providers/ThemeProvider";

function Application() {
  return (
    <ThemeProvider>
      <AudioProvider>
        <FloatingMenu />
        {/* <AudioControl /> */}
        <ApplicationRouter />
      </AudioProvider>
    </ThemeProvider>
  );
}

export default Application;
