import { RouterProvider, createBrowserRouter } from "react-router-dom";
import DirectoryView from "./components/DirectoryView";

function App() {
  const router = createBrowserRouter([
    {
      path: "/*",
      element: <DirectoryView />,
    }
  ]);

  return <RouterProvider router={router} />;
}

export default App;
