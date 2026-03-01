import UserNavbar from "./Component/UserNavbar";
import UserSidebar from "./Component/UserSidebar";

const UserLayout = ({ children }) => {
  return (
    <div
      className="
        min-h-screen
        bg-gray-100 dark:bg-gray-900
        text-gray-900 dark:text-gray-100
        transition-colors duration-300
      "
    >
      <UserNavbar />

      <div className="flex">
        {/* Sidebar */}
        <UserSidebar />

        {/* Main Content */}
        <main
          className="
            flex-1 p-4 md:p-6
            bg-gray-100 dark:bg-gray-900
          "
        >
          {children}
        </main>
      </div>
    </div>
  );
};

export default UserLayout;