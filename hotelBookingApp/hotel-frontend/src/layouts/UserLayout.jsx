import Navbar from "../components/Navbar";

export default function UserLayout({ children }) {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <div className="p-6">{children}</div>
    </div>
  );
}