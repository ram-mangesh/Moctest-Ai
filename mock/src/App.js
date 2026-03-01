import { BrowserRouter } from "react-router-dom";
import AdminRoutes from "./Component/Routes/AdminRoutes";
import { useEffect } from "react";
import UserRoutes from "./Component/Routes/UserRoutes";
import { loadTheme } from "./Component/utils/theem";


function App() {

    useEffect(() => {
    loadTheme();
  }, []);
  return (
    <BrowserRouter>

      <div className="min-h-screen bg-gray-100 dark:bg-gray-900
                      text-gray-900 dark:text-gray-100
                      transition-colors duration-300">
     
      <AdminRoutes />
      <UserRoutes />
      </div>
     
    </BrowserRouter>
  );
}

export default App;
